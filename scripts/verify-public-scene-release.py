"""Verify actual deployed Artico/Sou scene coverage and the simplified section heading."""
import sys
import time
from playwright.sync_api import sync_playwright
app=sys.argv[1] if len(sys.argv)>1 else 'artico'
base='https://thisizkavi-lab.github.io/'+('sou' if app=='sou' else 'artico-web')+'/'
route='social' if app=='sou' else 'lesson'
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for width,height in [(1280,900),(390,844)]:
        page=browser.new_page(viewport={'width':width,'height':height},is_mobile=width<500,has_touch=width<500)
        errors=[];failed=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:failed.append((r.status,r.url)) if r.status>=400 and r.url.startswith(base) else None)
        for chapter,scene_id in [(10,'l10-conv-1'),(62,'l62-conv-2'),(110,'l110-conv-1'),(117,'l117-conv-1'),(143,'l143-conv-2'),(145,'l145-conv-2')]:
            for attempt in range(12):
                try:
                    errors.clear();failed.clear()
                    page.goto(base+'?scenecheck='+str(time.time_ns())+f'#/{route}/{chapter}/study',wait_until='domcontentloaded',timeout=40000)
                    scene=page.locator('#'+scene_id)
                    scene.scroll_into_view_if_needed(timeout=25000)
                    stage=scene.locator('.pia-stage3d-mount.is-ready[data-directed=true]')
                    stage.wait_for(timeout=30000)
                    if chapter==10:
                        assert not page.locator('.ar-section-head-art').count()
                    assert stage.get_attribute('data-directed')=='true'
                    break
                except Exception:
                    if attempt==11:raise
                    time.sleep(3)
            scene.get_by_role('button',name='Next line',exact=True).click()
            page.wait_for_function("(id)=>document.querySelector('#'+id+' .pia-stage3d-mount')?.dataset.directedTurn?.endsWith('-t2')",arg=scene_id,timeout=15000)
            assert not errors,(app,width,scene_id,errors)
            assert not failed,(app,width,scene_id,failed)
            print('PUBLIC_SCENE_VERIFIED',app,width,scene_id,flush=True)
        if app=='artico':
            # Exercise the deployed IELTS route, not a static mock or an old v1 reader.
            errors.clear(); failed.clear()
            page.goto(base+'?ieltscheck='+str(time.time_ns())+'#/application/tests/ielts/speaking/study?unit=s-02&track=academic',wait_until='domcontentloaded',timeout=40000)
            studio=page.locator('.ie3-model')
            studio.wait_for(timeout=30000)
            studio.scroll_into_view_if_needed(timeout=25000)
            studio.locator('.ie3-room .pia-stage3d-mount.is-ready').wait_for(timeout=60000)
            assert studio.locator('.ie3-caption').get_attribute('data-turn')=='sp-study-0'
            studio.get_by_role('button',name='Next turn',exact=True).click()
            assert studio.locator('.ie3-caption').get_attribute('data-turn')=='sp-study-1'
            studio.locator('select#ie3-camera').select_option('wide')
            assert studio.locator('.ie3-room').get_attribute('data-shot')=='wide'
            studio.get_by_role('button',name='Full transcript',exact=True).click()
            assert studio.locator('.ie3-transcript button').count()==6
            studio.get_by_role('button',name='Replay this turn',exact=True).click()
            page.wait_for_function("()=>{const a=document.querySelector('.ie3-model audio'); return a && !a.paused && a.currentTime>=6}",timeout=15000)
            studio.get_by_role('button',name='Pause model',exact=True).click()
            page.locator('select#ielts-unit').select_option('s-03')
            prep=page.locator('.ie3-prep-grid')
            prep.wait_for(timeout=20000)
            page.locator('.ie3-room .pia-stage3d-mount.is-ready').wait_for(timeout=60000)
            page.get_by_role('button',name='Start 1-minute prep',exact=True).click()
            page.wait_for_function("()=>document.querySelector('.ie3-prep-head strong')?.textContent!=='1:00'",timeout=6000)
            page.locator('#ie3-prep-notes').fill('cedar box, brass clasp, family memory')
            assert page.locator('#ie3-prep-notes').input_value().startswith('cedar box')
            assert page.locator('.ie3-room').get_attribute('data-shot')=='desk'
            assert not errors,(app,width,'IELTS',errors)
            assert not failed,(app,width,'IELTS',failed)
            print('PUBLIC_IELTS_VERIFIED',width,flush=True)
        page.close()
    browser.close()
