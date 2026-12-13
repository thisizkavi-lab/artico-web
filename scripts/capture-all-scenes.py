"""Capture every source conversation and its individual turns in actual Chromium.

Each shard is independent. Screenshots are evidence for human/model review, not
automatic aesthetic approval. A JSON manifest records success/failure per scene.
"""
import argparse
import json
import pathlib
import time
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--first',type=int,required=True)
parser.add_argument('--last',type=int,required=True)
parser.add_argument('--width',type=int,default=1280)
parser.add_argument('--base',default='http://127.0.0.1:5173/')
parser.add_argument('--route',default='lesson')
parser.add_argument('--all-turns',action='store_true')
args=parser.parse_args()
out=pathlib.Path('reports/full-scene-review')/f'{args.first:03d}-{args.last:03d}-{args.width}'
out.mkdir(parents=True,exist_ok=True)
records=[]
def source(ch):
    return json.loads(pathlib.Path(f'public/social-fluency/lessons/lesson-{ch}.json').read_text())
def capture(locator,name):
    p=out/f'{name}.jpg'
    locator.screenshot(path=str(p),type='jpeg',quality=76,timeout=30000)
    return p.name
def save_manifest():
    (out/'manifest.json').write_text(json.dumps({'base':args.base,'width':args.width,'first':args.first,'last':args.last,'records':records},ensure_ascii=False,indent=2))
def sheets():
    files=[(r['id'],r['images'][0]) for r in records if r.get('images')]
    for start in range(0,len(files),12):
        group=files[start:start+12]
        sheet=Image.new('RGB',(1200,240*((len(group)+2)//3)),(247,247,247))
        draw=ImageDraw.Draw(sheet)
        for i,(label,filename) in enumerate(group):
            x=(i%3)*400;y=(i//3)*240
            with Image.open(out/filename) as img:
                img.thumbnail((390,212))
                sheet.paste(img,(x+(400-img.width)//2,y+4))
            draw.text((x+10,y+218),label,fill=(25,25,25))
        sheet.save(out/f'contact-{start//12+1}.jpg',quality=88)
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    try:
        for chapter in range(args.first,args.last+1):
            blocks=[b for section in source(chapter)['sections'] for b in section.get('blocks',[]) if b['kind']=='conversation']
            # One page per chapter releases the previous WebGL contexts and audio.
            page=browser.new_page(viewport={'width':args.width,'height':900 if args.width>=700 else 844},is_mobile=args.width<500,has_touch=args.width<500)
            errors=[];failed=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:failed.append({'status':r.status,'url':r.url}) if r.status>=400 and r.url.startswith(args.base.split('?')[0]) else None)
            try:
                for attempt in range(15):
                    try:
                        separator='&' if '?' in args.base else '?'
                        page.goto(f'{args.base}{separator}scene_review={time.time_ns()}#/{args.route}/{chapter}/study',wait_until='domcontentloaded',timeout=30000)
                        page.locator('#'+blocks[0]['id']).wait_for(timeout=10000)
                        break
                    except Exception:
                        if attempt==14:raise
                        time.sleep(1)
                for block in blocks:
                    sid=block['id'];record={'chapter':chapter,'id':sid,'setting':block.get('setting'),'images':[],'turns':[]}
                    records.append(record)
                    try:
                        card=page.locator('#'+sid)
                        card.scroll_into_view_if_needed(timeout=30000)
                        if block.get('mode')=='email-thread':
                            record['medium']='email'
                            record['images'].append(capture(card,sid+'-email'))
                        elif card.locator('.pia-message-thread').count():
                            record['medium']='message'
                            for i,turn in enumerate(block['turns']):
                                row=card.locator('.pia-dialogue-turn').nth(i)
                                row.click()
                                assert row.get_attribute('aria-current')=='true',(sid,turn['id'])
                                record['turns'].append(turn['id'])
                                if i==0:record['images'].append(capture(card.locator('.pia-message-thread'),sid+'-message'))
                        else:
                            record['medium']='3d'
                            stage=card.locator('.pia-stage3d-mount.is-ready')
                            stage.wait_for(timeout=45000)
                            assert stage.get_attribute('data-directed')=='true',sid
                            assert stage.locator('canvas').count()==1,sid
                            for i,turn in enumerate(block['turns']):
                                if i:card.get_by_role('button',name='Next line',exact=True).click()
                                page.wait_for_function("(v)=>document.querySelector('#'+v.id+' .pia-stage3d-mount.is-ready')?.dataset.directedTurn?.endsWith(v.turn)",arg={'id':sid,'turn':turn['id']},timeout=12000)
                                page.wait_for_timeout(240)
                                bubble=card.locator('.pia-stage-bubble').bounding_box()
                                canvas=stage.bounding_box()
                                assert bubble and canvas and bubble['y']+bubble['height']<=canvas['y']+2,(sid,turn['id'],'bubble overlaps stage')
                                record['turns'].append(turn['id'])
                                if args.all_turns or i==0:
                                    record['images'].append(capture(card.locator('.pia-scene-world'),sid+'-'+str(i+1)))
                        record['status']='rendered-needs-review'
                        print('CAPTURED',sid,record['medium'],len(record['turns']),flush=True)
                    except Exception as e:
                        record['status']='render-failed';record['error']=str(e)
                        print('RENDER_FAILED',sid,str(e)[:400],flush=True)
                    save_manifest()
                if errors or failed:
                    records.append({'chapter':chapter,'status':'page-errors','errors':errors,'failedRequests':failed})
            except Exception as e:
                records.append({'chapter':chapter,'status':'chapter-failed','error':str(e)})
            finally:
                page.close()
                save_manifest()
    finally:
        browser.close()
        sheets()
        save_manifest()
expected=sum(len([b for section in source(ch)['sections'] for b in section.get('blocks',[]) if b['kind']=='conversation']) for ch in range(args.first,args.last+1))
successful=sum(r['status']=='rendered-needs-review' for r in records)
print('COVERAGE',successful,'/',expected,flush=True)
assert successful==expected and all(r['status']=='rendered-needs-review' for r in records), 'See manifest for failures'
