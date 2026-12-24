"""Verify actual deployed Artico/Sou scene coverage and the simplified section heading."""
import os
import sys
import time
from playwright.sync_api import sync_playwright
app=sys.argv[1] if len(sys.argv)>1 else 'artico'
base='https://thisizkavi-lab.github.io/'+('sou' if app=='sou' else 'artico-web')+'/'
base=os.environ.get('ARTICO_VERIFY_BASE', base)
route='social' if app=='sou' else 'lesson'
scenes=[(10,'l10-conv-1'),(62,'l62-conv-2'),(110,'l110-conv-1'),(117,'l117-conv-1'),(143,'l143-conv-2'),(145,'l145-conv-2')]

def normal(text):
    return ' '.join(text.split())

def live_turns(page, chapter, scene_id):
    reply=page.request.get(base+f'social-fluency/lessons/lesson-{chapter}.json', timeout=10000)
    assert reply.ok, (chapter, reply.status)
    return next(block['turns'] for section in reply.json()['sections'] for block in section['blocks'] if block.get('id')==scene_id)

def assert_caption(scene, turn):
    caption=scene.locator('.pia-cinema-caption')
    caption.wait_for()
    assert caption.get_attribute('id')=='line-'+turn['id']
    assert normal(caption.locator('.pia-caption-english').inner_text())==normal(turn['en'])
    assert normal(caption.locator('.pia-caption-speaker').text_content() or '')==normal(turn['who'])

def assert_painted_ink(scene, scene_id):
    stage=scene.locator(f'.pia-stage3d-mount.is-ready[data-ink-staging="{scene_id}"]')
    stage.wait_for(timeout=30000)
    canvas=stage.locator('canvas')
    canvas.wait_for()
    # Confirm the active drawing is painted, not just an empty mounted canvas.
    canvas.evaluate('''c=>{const ctx=c.getContext('2d');if(!ctx||!c.width||!c.height)throw Error('empty scene canvas');const p=ctx.getImageData(Math.floor(c.width*.5),Math.floor(c.height*.5),1,1).data;if(!p[3])throw Error('scene canvas has not painted')}''')
    return stage

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('ARTICO_VERIFY_CHROMIUM'),args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for width,height in [(1280,900),(390,844)]:
        page=browser.new_page(viewport={'width':width,'height':height},is_mobile=width<500,has_touch=width<500)
        page.add_init_script(
            "localStorage.setItem('artico.explanation-language.v1','en');"
            "localStorage.setItem('artico.preferences.v1',JSON.stringify({onboardingDone:true}));"
            "localStorage.setItem('artico.sf.tour.v1',JSON.stringify({studyDone:true,practiceDone:true}));"
        )
        errors=[];failed=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:failed.append((r.status,r.url)) if r.status>=400 and r.url.startswith(base) else None)
        for chapter,scene_id in scenes:
            for attempt in range(12):
                try:
                    errors.clear();failed.clear()
                    page.goto(base+'?scenecheck='+str(time.time_ns())+f'#/{route}/{chapter}/study',wait_until='domcontentloaded',timeout=40000)
                    scene=page.locator('#'+scene_id)
                    scene.scroll_into_view_if_needed(timeout=25000)
                    if app=='artico':
                        assert_painted_ink(scene, scene_id)
                        turns=live_turns(page, chapter, scene_id)
                        assert_caption(scene, turns[0])
                    else:
                        stage=scene.locator('.pia-stage3d-mount.is-ready[data-directed=true]')
                        stage.wait_for(timeout=30000)
                        assert stage.get_attribute('data-directed')=='true'
                    if chapter==10:
                        assert not page.locator('.ar-section-head-art').count()
                    break
                except Exception:
                    if attempt==11:raise
                    time.sleep(3)
            scene.get_by_role('button',name='Next line',exact=True).click()
            if app=='artico':
                assert_caption(scene, turns[1])
                assert_painted_ink(scene, scene_id)
            else:
                page.wait_for_function("(id)=>document.querySelector('#'+id+' .pia-stage3d-mount')?.dataset.directedTurn?.endsWith('-t2')",arg=scene_id,timeout=15000)
            assert not errors,(app,width,scene_id,errors)
            assert not failed,(app,width,scene_id,failed)
            print('PUBLIC_SCENE_VERIFIED',app,width,scene_id,flush=True)
        if app=='artico':
            # The original 3D experience is explicitly selectable, not the default.
            errors.clear(); failed.clear()
            page.goto(base+'?stage=3d&scenecheck='+str(time.time_ns())+'#/lesson/1/study',wait_until='domcontentloaded',timeout=40000)
            scene=page.locator('#l1-conv-1')
            scene.scroll_into_view_if_needed(timeout=25000)
            studio_stage=scene.locator('.pia-stage3d-mount.is-ready[data-studio-shotpack="l1-conv-1"]')
            studio_stage.wait_for(timeout=30000)
            studio_stage.locator('canvas').wait_for()
            assert scene.locator('[data-ink-staging]').count()==0
            turns=live_turns(page, 1, 'l1-conv-1')
            assert_caption(scene, turns[0])
            scene.get_by_role('button',name='Next line',exact=True).click()
            assert_caption(scene, turns[1])
            assert not errors and not failed, (width, '3D', errors, failed)
            print('PUBLIC_3D_OPT_IN_VERIFIED',width,flush=True)
            # Exercise the deployed IELTS Study v3 Speaking Part 1 & Part 2 routes.
            errors.clear(); failed.clear()
            page.goto(base+'?ieltscheck='+str(time.time_ns())+'#/application/tests/ielts/speaking/study?part=1&tab=intro',wait_until='domcontentloaded',timeout=40000)
            deck=page.locator('.is3-deck-card')
            deck.wait_for(timeout=30000)
            assert '01 / 04' in (deck.locator('.is3-deck-counter').text_content() or '')
            deck.get_by_role('button',name='Next slide',exact=True).click()
            assert '02 / 04' in (deck.locator('.is3-deck-counter').text_content() or '')
            studio=page.locator('.is3-spk-studio')
            studio.wait_for(timeout=30000)
            studio.locator('.audio-frame .wave-meter svg').wait_for(timeout=15000)
            assert studio.locator('.is3-spk-q-row').count()==4
            studio.locator('.is3-spk-q-row').nth(1).click()
            assert studio.locator('.is3-spk-beat').count()>=2
            assert not errors,(app,width,'IELTS-P1',errors)
            assert not failed,(app,width,'IELTS-P1',failed)

            errors.clear(); failed.clear()
            page.goto(base+'?ieltscheck='+str(time.time_ns())+'#/application/tests/ielts/speaking/study?part=2&tab=intro',wait_until='domcontentloaded',timeout=40000)
            p2=page.locator('.is3-spk-studio')
            p2.wait_for(timeout=30000)
            p2.locator('.audio-frame .wave-meter svg').wait_for(timeout=15000)
            assert p2.locator('.is3-spk-beat').count()==4
            p2.get_by_role('tab',name='Draft',exact=True).click()
            notes_box=p2.locator('.is3-scratch-textarea')
            notes_box.wait_for(timeout=10000)
            notes_box.fill('cedar box, brass clasp, family memory')
            assert notes_box.input_value().startswith('cedar box')
            assert not errors,(app,width,'IELTS-P2',errors)
            assert not failed,(app,width,'IELTS-P2',failed)
            print('PUBLIC_IELTS_VERIFIED',width,flush=True)
        page.close()
    browser.close()
