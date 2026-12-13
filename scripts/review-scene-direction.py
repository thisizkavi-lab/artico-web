"""Render real WebGL scenes, capture evidence, and verify authored turns in Chromium."""
import base64
import pathlib
import time
from playwright.sync_api import sync_playwright

root = pathlib.Path('reports/scene-direction')
root.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(args=['--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'Stage3DWorld' in m.text else None)
    for attempt in range(20):
        try:
            page.goto('http://127.0.0.1:5173/#/lesson/8/study', wait_until='domcontentloaded', timeout=10000)
            break
        except Exception:
            time.sleep(1)
    for scene_id in ['l8-conv-1', 'l8-conv-2']:
        scene = page.locator('#' + scene_id)
        scene.scroll_into_view_if_needed(timeout=45000)
        stage = scene.locator('.pia-stage3d-mount.is-ready')
        stage.wait_for(timeout=60000)
        assert stage.get_attribute('data-directed') == 'true'
        assert stage.locator('canvas').count() == 1
        if scene_id == 'l8-conv-2':
            assert '"Rohan":"sam"' in stage.get_attribute('data-wardrobe')
            assert '"Jake":"ben"' in stage.get_attribute('data-wardrobe')
            assert '"Rohan":"sneakers"' in stage.get_attribute('data-footwear')
        for turn in range(1, 5):
            if turn > 1:
                scene.get_by_role('button', name='Next line', exact=True).click()
            page.wait_for_timeout(900)
            assert stage.get_attribute('data-directed-turn').endswith('-t' + str(turn))
            bubble = scene.locator('.pia-stage-bubble').bounding_box()
            canvas = stage.bounding_box()
            assert bubble['y'] + bubble['height'] <= canvas['y'] + 1, (bubble,canvas)
            image = scene.locator('.pia-scene-world').screenshot(type='jpeg', quality=80)
            name = scene_id + '-t' + str(turn) + '.jpg'
            (root / name).write_bytes(image)
            if scene_id == 'l8-conv-2' and turn in [1, 3]:
                print('REVIEW_IMAGE ' + name + ' ' + base64.b64encode(image).decode(), flush=True)
            print('RENDERED', name, flush=True)
    assert not errors, errors
    browser.close()

# Review the newly specialized sets separately, including the seated salon.
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(47,1),(49,1),(49,2),(50,1),(50,2),(51,2),(52,1),(53,1),(56,1)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':390,'height':844})
    page.goto('http://127.0.0.1:5173/#/lesson/34/study',wait_until='domcontentloaded')
    chat=page.locator('#l34-conv-2 .pia-message-thread')
    chat.scroll_into_view_if_needed(timeout=45000)
    assert chat.locator('.pia-dialogue-turn').count()==4
    assert not page.locator('#l34-conv-2 canvas').count()
    chat.locator('.pia-dialogue-turn').nth(2).click()
    assert chat.locator('.pia-dialogue-turn').nth(2).get_attribute('aria-current')=='true'
    shot=chat.screenshot(type='jpeg',quality=70)
    (root/'l34-message-thread.jpg').write_bytes(shot)
    print('REVIEW_IMAGE l34-message-thread.jpg '+base64.b64encode(shot).decode(),flush=True)
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(57,2),(61,1),(62,1),(62,2),(64,2),(67,2),(70,1)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(71,1),(71,2),(72,1),(77,2),(80,2),(82,1),(84,1),(85,1)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(87,1),(91,1),(95,1),(96,1)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        if chapter==91:
            for _ in range(3): scene.get_by_role('button',name='Next line',exact=True).click()
            page.wait_for_timeout(800)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(105,2),(108,2),(110,1),(110,2),(114,1),(115,2)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()

with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    for chapter,n in [(116,1),(117,1),(119,1),(120,2),(133,2),(135,1),(140,1),(141,2),(143,2),(144,1),(145,2)]:
        page.goto(f'http://127.0.0.1:5173/#/lesson/{chapter}/study',wait_until='domcontentloaded')
        scene=page.locator(f'#l{chapter}-conv-{n}')
        scene.scroll_into_view_if_needed(timeout=45000)
        scene.locator('.pia-stage3d-mount.is-ready').wait_for(timeout=60000)
        if chapter==117:
            for _ in range(2):scene.get_by_role('button',name='Next line',exact=True).click()
            page.wait_for_timeout(800)
        shot=scene.locator('.pia-scene-world').screenshot(type='jpeg',quality=60)
        name=f'l{chapter}-conv-{n}-set.jpg'
        (root/name).write_bytes(shot)
        print('REVIEW_IMAGE '+name+' '+base64.b64encode(shot).decode(),flush=True)
    assert not errors,errors
    browser.close()
