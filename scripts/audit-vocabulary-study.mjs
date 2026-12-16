// Run with Node on the Artico checkout; optional output path is for disposable QA.
// This checks every source/render linkage. It does NOT certify picture meaning.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createServer } from 'vite'
import { renderToStaticMarkup } from 'react-dom/server'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const vite=await createServer({ server:{middlewareMode:true,hmr:false}, appType:'custom' })
try {
  const { vocabularyPracticeGroups }=await vite.ssrLoadModule('/src/web/vocabularyPracticeData.js')
  const { vocabularyStudyInventory }=await vite.ssrLoadModule('/src/web/vocabularyStudyInventory.js')
  const { vocabularyStudyGloss }=await vite.ssrLoadModule('/src/web/vocabularyStudyLocale.js')
  const { loadLessonVectorModule,resolveRendererFromModule }=await vite.ssrLoadModule('/src/web/vocab-svg/registry.js')
  const { vocabularyVisual }=await vite.ssrLoadModule('/src/web/vocabularyVisual.js')
  const { vocabularyIsTextFirstArt }=await vite.ssrLoadModule('/src/web/vocabularyReviewedMedia.js')
  const artManifest=read('src/web/vocabularyCourseArt.json')
  const byTopic=new Map(read('src/web/vocabularyTopics.json').map(item=>[item.sourceLesson,item]))
  const captures={}
  const captureThrough=Number(process.env.VOCAB_AUDIT_CAPTURE_THROUGH||0)
  const roots='public/audio/artico-course/v1/'
  const codes = Array.from({ length:78 },(_,i)=>i+1)
  const inventories=Object.fromEntries(codes.map(topic=>{
    const path=roots+'index/vocab-'+String(topic).padStart(2,'0')+'.json'
    return [topic,existsSync(path)? read(path).clips : {}]
  }))
  const cards = []
  const failures=[]
  for (const topic of codes) {
    const plan=vocabularyStudyInventory[topic]
    const vector=topic>2 ? await loadLessonVectorModule(topic):null
    for (const [g,group] of vocabularyPracticeGroups(topic).entries()) {
      const contextual=plan?.groups.find(item=>item.index===g)
      for (const entry of group.items) {
        const { term,ja,flag,audioKey,fallbackTopic }=entry
        const onALesson=inventories[topic][audioKey] ? topic : fallbackTopic && inventories[fallbackTopic][audioKey] ? fallbackTopic : 0
        const clip=onALesson ? inventories[onALesson][audioKey][1] : ''
        if (clip && !existsSync(roots+clip)) failures.push([topic, term, 'audio-file'])
        const resolved=topic>2 ? vocabularyVisual(term,topic) : null
        const fn=resolveRendererFromModule(vector,resolved?.type==='vector-svg' ? resolved.term : term)
        let asset=flag?'flag':topic===2?'number-context':resolved?.type || 'none'
        let render='not-applicable', hash='', moving=false
        let file=String(resolved?.src||'').split('/artico-web/').pop()
        if (file.startsWith('/')) file=file.slice(1)
        if(fn && resolved?.type==='vector-svg') {
          try {
            const svg=renderToStaticMarkup(fn('audit-key',resolved.term))
            render=svg.includes('<svg')?'svg':'miss'
            if(topic<=captureThrough && render==='svg') (captures[topic] ||= []).push({term,svg})
            moving=/class="[^"]*(?:vv-anim|animate|motion-)[^"]*"/.test(svg)
            hash=createHash('sha256').update(svg).digest('hex').slice(0,16)
          } catch(error) { render='error'; failures.push([topic,term,String(error.message)]) }
        } else if(resolved?.type==='vector-svg') {
          asset='claimed-vector-no-renderer'; render='miss'
        } else if (file && !/^[a-z]+:/i.test(file)) {
          render=existsSync('public/'+file)?'asset-file':'missing-file'
          if (render==='missing-file') failures.push([topic,term,file])
        } else if (asset==='none' && (vocabularyIsTextFirstArt(term,topic) || artManifest.textOnly?.[topic+':'+term.toLowerCase().trim()])) asset='intentional-text'
        cards.push({
          topic,group:group.id,term,
          study:plan?.dedicated?'dedicated-context':contextual?.focus.includes(term)? 'focus':'section-reference',
          studyArt:contextual?.visual?.includes(term) ?? false,
          asset,render,hash,moving,audioOwner:onALesson || null,
          languages:['ja','ne','zh','ko'].filter(lang=>lang==='ja'?Boolean(plan?.jaGloss?.[term] || ja):Boolean(vocabularyStudyGloss(term,topic,lang))),
        })
      }
    }
  }
  const types={}
  const coverage={}
  for(const item of cards) {
    types[item.render]=(types[item.render]||0)+1
    coverage[item.asset]=(coverage[item.asset]||0)+1
  }
  const repeatGroups=new Map()
  for(const card of cards.filter(c=>c.hash)) {
    const key=card.topic+':'+card.hash
    repeatGroups.set(key,[...(repeatGroups.get(key)||[]),card.term])
  }
  const exactSameGraphic=[...repeatGroups].filter(([,values])=>values.length>1)
  const topicDecisions=codes.map(topic=>{
    const entry=vocabularyStudyInventory[topic]
    return { topic,title:byTopic.get(topic).topic,pattern:entry?.pattern || null,contextCount:entry?.groups.length || 0,audit:entry?.audit || null }
  })
  const summary={ count:cards.length, topicsWithDecision:topicDecisions.filter(t=>t.pattern).length,
    kinds:coverage,render:types, exactDuplicateSets:exactSameGraphic.length,
    focused:cards.filter(c=>c.study==='focus').length,
    selectedForIllustration:cards.filter(c=>c.studyArt).length,
    noExactOrFallbackClip:cards.filter(c=>!c.audioOwner).length,
    support: Object.fromEntries(['ja','ne','zh','ko'].map(lang=>[lang,cards.filter(c=>c.languages.includes(lang)).length])),
    hardFailureCount:failures.length,
  }
  if(process.argv[2])writeFileSync(resolve(process.argv[2]),JSON.stringify({summary,topicDecisions,failures,exactSameGraphic,cards}))
  if(process.argv[3] && captureThrough) writeFileSync(resolve(process.argv[3]),JSON.stringify(captures))
  console.log(JSON.stringify(summary,null,2))
  if(failures.length) console.log('First unavailable/failed artifacts:', JSON.stringify(failures.slice(0,30)))
} finally {
  await vite.close()
}
