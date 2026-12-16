#!/usr/bin/env python3
"""Validate actual browser card media, not just the SVG asset inventory.

Run a local production build, then with Python Playwright and Chromium:
  python scripts/audit-vocabulary-rendered-media.py --base http://127.0.0.1:5342/artico-web/
An existing Chromium can be supplied with --chromium-executable.
"""
import argparse
import asyncio
import json
import sys
from pathlib import Path
from playwright.async_api import async_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--base', default='http://127.0.0.1:5342/artico-web/')
parser.add_argument('--mode',choices=['both','study','practice'],default='both')
parser.add_argument('--report',type=Path,default=Path('/tmp/artico-vocabulary-rendered-media.json'))
parser.add_argument('--lanes',type=int,choices=range(1,6),default=5)
parser.add_argument('--chromium-executable')
parser.add_argument('topics',type=int,nargs='*',metavar='TOPIC')
args=parser.parse_args()
root=args.base.rstrip('/')+'/'
mode=args.mode
maxjobs=args.lanes
numbers=sorted(set(args.topics)) or list(range(1,79))
if not all(1<=n<=78 for n in numbers):
  parser.error('topics must be between 1 and 78')
obj={1:'.vl-atlas',2:'.vl02-lesson',9:'.vhs',14:'.vba-atlas',20:'.vft-study'}
# An allowlist rather than a white card masquerading as successfully loaded art.
# Existing authentic dialogues, lexical prompts and nonliteral idioms may be
# text-first. Additions require a deliberate decision or a real illustration.
text_led={
  8:{'be on the fence','on the fence','sit on the fence','cold feet','get cold feet',
    'face the music','piece of cake','have a heart of gold','heart of gold','head over heels',
    'pain in the neck','pulling your leg','hear something on the grapevine','hit the nail on the head',
    'let the cat out of the bag','on the ball','take something with a pinch of salt','spill the beans'},
  12:{'monkey wrench'},18:{'secretive','dishonest','arrogant','brave'},19:{'depressed','moods'},
}
atlas_text_led={'country / countries','nationality / nationalities','city','hometown','state','ZIP code','Where are you from?',"I'm from ..."}
js = """({mode,settled})=>{
 const rows=[...document.querySelectorAll(mode==='study'?'article.vlt-card[data-study-term]':'li[data-practice-term]')];
 const box=e=>{const b=e.getBoundingClientRect();return [Math.round(b.width),Math.round(b.height)]};
 function inspect(e){
   const size=box(e), css=getComputedStyle(e);
   if(Math.min(...size)<8 || css.visibility==='hidden' || css.display==='none' || Number(css.opacity)===0) return {bad:'hidden-or-subpixel',size};
   if(e.tagName==='IMG'){
     if(!e.complete)return {pending:'raster-loading',size};
     if(e.naturalWidth<2||e.naturalHeight<2)return {bad:'invalid-image',size};
     return {kind:'image',size,real:[e.naturalWidth,e.naturalHeight]};
   }
   if(e.tagName==='CANVAS'){
     if(e.dataset.rendered!=='true') return {pending:'canvas-first-paint',size};
     try {
       const g=e.getContext('2d');
       const pixels=g.getImageData(0,0,e.width,e.height).data;
       const colors=new Set();
       for(let y=1;y<8;y++)for(let x=1;x<8;x++){
         const i=(Math.floor(y*e.height/8)*e.width+Math.floor(x*e.width/8))*4;
         if(pixels[i+3]>0)colors.add(`${pixels[i]>>4}:${pixels[i+1]>>4}:${pixels[i+2]>>4}`);
       }
       return colors.size>3 ? {kind:'canvas',size,colors:colors.size} : {bad:'unpainted-canvas',size};
     } catch { return {bad:'unreadable-canvas',size}; }
   }
   if(e.tagName.toLowerCase()==='svg'){
     const content=e.querySelectorAll('path,rect,circle,polyline,polygon,line,ellipse,image,text,use,g');
     const nonfixed=[...content].filter(w=>w.closest('defs')===null);
     if(nonfixed.length<2 && !e.classList.contains('vlt-color-swatch') && !e.textContent.trim())return {bad:'empty-svg',size};
     const bbox=e.getBBox();
     if(bbox.width<8||bbox.height<8)return {bad:'degenerate-svg',size};
     return {kind:'svg',size,marks:nonfixed.length};
   }
   if(e.classList.contains('vpr-numeric'))return {kind:e.textContent.trim()?'numeric-cue':null,size};
   if(getComputedStyle(e).backgroundImage!=='none')return {kind:'background',size,src:getComputedStyle(e).backgroundImage};
   return {bad:'unrecognized-stage',size};
 }
 return rows.map(e=>{
  const isArt=mode==='study'?e.classList.contains('vlt-image-card'):!e.classList.contains('is-type-only');
  const term=mode==='study'?e.dataset.studyTerm:e.dataset.practiceTerm;
  const scope=mode==='study'?e.querySelector('.vlt-visual,.vsc-action,.vlt-action-visual')||e:e.querySelector('.prac-art-wrap');
  const medias=[...scope?.querySelectorAll('img:not([hidden]),canvas,svg:not(.vpr-word-eye),.vlt-body-sprite,.vpr-numeric')||[]];
  const media=medias.find(node=>box(node).every(x=>x>=8)&&(!node.closest('button')||mode==='practice'))||medias[0];
  if(!isArt)return {term,status:'text-only',size:box(e)};
  if(!media)return {term,status:settled?'blank':'pending',why:scope?.querySelector('.vv-stage')?'svg-stage-with-no-renderer':scope?'frame-without-media':'no-frame',size:box(e)};
  if(mode==='study'&&scope===e && media.closest('button'))return {term,status:'blank',why:'only-audio-icon',size:box(e)};
  const x=inspect(media);
  return {term,status:x.kind?'rendered':x.pending?'pending':'blank',...x,why:x.bad};
 });
}"""
async def audit(b,numbers,results,i):
 w=[908,320,390,760,390][i%5]
 p=await b.new_page(viewport={'width':w,'height':840},has_touch=w<620,reduced_motion='reduce')
 p.set_default_timeout(7500)
 crashes=[]
 p.on('pageerror',lambda e:crashes.append(str(e)))
 await p.route('https://**/*',lambda r:r.abort())
 # Increase the preload range only, still exercise the real production IntersectionObserver
 # widget, dynamic imports, SVG React renderer, raster requests and browser layout for every row.
 await p.add_init_script("""(()=>{
 localStorage.setItem('artico.explanation-language.v1','ja');
 localStorage.setItem('artico.support-language.v1','ja');
 })()""")
 for n in numbers:
  last=len(crashes)
  data={'topic':n,'width':w,'modes':{}}
  for m in (['study','practice'] if mode=='both' else [mode]):
   try:
    await p.goto(root+'#/lesson/146/study/'+f'{n:02}'+('?mode=practice' if m=='practice' else ''),wait_until='domcontentloaded')
    await p.locator('.vl-vocabulary-modes a').nth(int(m=='practice')).wait_for(state='visible')
    await p.wait_for_function("document.documentElement.lang==='ja'")
    await p.wait_for_function("(b)=>document.querySelector('.vl-vocabulary-modes a:nth-child('+b+')')?.getAttribute('aria-current')==='page'",arg=(2 if m=='practice' else 1))
    await p.locator('.vpr-picker' if m=='practice' else obj.get(n,f'[data-vocabulary-card-study="{n}"]')).wait_for(state='visible')
    if m=='practice':
     await p.evaluate("""async()=>{
      const rows=[...document.querySelectorAll('li:not(.is-type-only)[data-practice-term]')];
      const stableFrame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      for(let i=0;i<rows.length;i+=4){rows[i].scrollIntoView({block:'center',behavior:'instant'});await stableFrame();}
      if(rows.length)rows.at(-1).scrollIntoView({block:'center',behavior:'instant'});
      await stableFrame();
      for(const row of rows.filter(x=>!x.querySelector('.prac-art-wrap'))){row.scrollIntoView({block:'center',behavior:'instant'});await stableFrame();}
     }""")
    await p.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
    for tick in range(10):
     is_final=tick==9
     rows=await p.evaluate(js,{'mode':m,'settled':is_final})
     waiting=len([r for r in rows if r['status']=='pending'])
     if not waiting or is_final: break
     await p.wait_for_timeout(45)
    tab=await p.locator('.vl-lesson-identity h1').inner_text()
    structural=None
    if m=='study' and n in obj:
     structural=await p.locator(obj[n]).first.evaluate("e=>({width:e.clientWidth,height:e.clientHeight,svg:e.querySelectorAll('svg').length,images:[...e.querySelectorAll('img')].map(x=>[x.complete,x.naturalWidth,x.src]),terms:e.querySelectorAll('[data-study-object-term], [data-study-term],tbody tr, [data-body-region]').length})")
    data['modes'][m]={'title':tab,'rows':rows,'special':structural}
   except Exception as e:
    data['modes'][m]={'error':str(e)}
  data['pageErrors']=crashes[last:]
  results[n]=data
  print(n,w,' '.join(f'{m}='+str(len(x.get('rows',[])))+'/'+str(sum(r['status']=='blank' for r in x.get('rows',[])))+'/'+str(sum(r['status']=='text-only' for r in x.get('rows',[])))+(f": ERR {x['error'][:120]}" if 'error' in x else '') for m,x in data['modes'].items()),flush=True)
 await p.close()
async def main():
 async with async_playwright() as a:
  b=await a.chromium.launch(executable_path=args.chromium_executable,headless=True,args=['--mute-audio'])
  results={};await asyncio.gather(*(audit(b,numbers[i::maxjobs],results,i) for i in range(maxjobs)))
  args.report.write_text(json.dumps(results,ensure_ascii=False,indent=2))
  totals={}
  for m in ['study','practice']:
   routes=[r['modes'][m] for r in results.values() if m in r['modes']]
   rows=[x for r in routes for x in r.get('rows',[])]
   unexpected_text=[
     [n,r['term']] for n,e in results.items()
     for r in e['modes'].get(m,{}).get('rows',[])
     if r['status']=='text-only' and r['term'] not in
     (atlas_text_led if n==1 and m=='practice' else text_led.get(n,set()))
   ]
   totals[m]={'routes':len(routes),'unreviewedTextOnly':unexpected_text,'errors':[r['error'] for r in routes if 'error'in r], 'rows':len(rows),'visuals':sum(r['status']=='rendered' for r in rows),'textOnly':sum(r['status']=='text-only' for r in rows),'blanks':sum(r['status']=='blank' for r in rows),'stillPending':sum(r['status']=='pending' for r in rows)}
  print(json.dumps(totals,ensure_ascii=False),flush=True)
  await b.close()
  if any(row['pageErrors'] for row in results.values()) or any(
      x['errors'] or x['blanks'] or x['stillPending'] or x['unreviewedTextOnly'] for x in totals.values()):
    return 1
  if len(numbers)==78 and mode in ('both','practice') and totals['practice']['rows']!=4139:
    print('Expected 4,139 Practice rows. If content changed intentionally, review the new count.',file=sys.stderr)
    return 1
  return 0
sys.exit(asyncio.run(main()))
