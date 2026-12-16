import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#425650',paper='#e9ecdf',white='#f1ecd7',card='#dbe2cf',pale='#cad7bf',teal='#789a8b',deep='#5b786e',blue='#90a8ac',
 clay='#ad8075',skin='#bc9379',warm='#c5ab80',wood='#b0977c',muted='#7b9488'
const line={stroke:ink,strokeWidth:1.55,strokeLinecap:'round',strokeLinejoin:'round'}
const formats=['article','autobiography','bestseller','biography','e-reader','gossip magazine','hardcover / hardback','novel','paperback','audiobook','e-book']
const genres=['fiction','nonfiction / non-fiction','self-help','genre']
const parts=['chapter','cover','headline','horoscope','illustration','page','plot','spine','story']
const opinions=['glowing reviews','highbrow','page-turner']
export const books63Terms=Object.freeze([...formats,...genres,...parts,...opinions])
const captions={
 article:'One complete piece inside a publication',autobiography:'The writer tells their own life story',
 bestseller:'One of the books selling the most copies',biography:'The writer tells another person’s life story',
 'e-reader':'The device used to read digital books','gossip magazine':'A magazine about other people’s private lives',
 'hardcover / hardback':'A book with thick, rigid covers',novel:'A book-length story told through chapters',
 paperback:'A book with a thin, flexible cover',audiobook:'A book you can listen to',
 'e-book':'The digital book itself, not the device',
 fiction:'Writing with people or events the author invents',
 'nonfiction / non-fiction':'Writing about real subjects or events',
 'self-help':'A book that offers ways to improve a part of life',
 genre:'A type of writing with shared features',
 chapter:'A named or numbered section of a book',cover:'The outer front of the closed book',
 headline:'The large title above a news article',horoscope:'A prediction in a magazine or newspaper',
 illustration:'A picture that helps tell the story',page:'One numbered side in the book',
 plot:'How the story’s events connect and develop',
 spine:'The bound edge where the pages meet',
 story:'A telling of what happens to people or characters',
 'glowing reviews':'Reviews that praise the book very highly',
 highbrow:'A word for work seen as intellectual or demanding',
 'page-turner':'An absorbing book you want to keep reading',
}
function Word({x=152,y,text,fill=ink,size=13,weight=680}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={fill} fontFamily="system-ui,sans-serif" fontWeight={weight} fontSize={size}>{text}</text>
}
function Lines({x,y,w=52,n=4,step=7,color=muted}){
 return <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
  {Array.from({length:n},(_,i)=><path key={i} d={`M${x} ${y+i*step}h${w-(i%3)*8}`}/>)}
 </g>
}
function Desk({night=false}){
 return <><path d="M0 131h304v26H0Z" fill={night?'#a4a791':'#cbbda1'}/>
  <path d="M0 135h304m-274 13h60m111-3h62" fill="none" stroke={night?'#959b87':'#b6a589'} strokeWidth="1.3"/>
 </>;
}
function Portrait({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-22 18q1-13 15-20 13-6 25 1 12 5 13 19Z" fill={teal}/>
  <ellipse cy="-7" rx="13" ry="16" fill={skin}/>
  <path d="M-12-7q-4-16 8-17 16-3 19 10-8 2-14-5-4 9-13 12Z" fill={ink}/>
  <circle cx="-4" cy="-6" r="1.4" fill={ink} stroke="none"/><circle cx="6" cy="-6" r="1.4" fill={ink} stroke="none"/>
  <path d="M-3 1q5 3 9 0" fill="none" stroke="#855b51" strokeWidth="1.1"/>
 </g>
}
function OpenBook({x=54,y=49,s=1,focus,title,children}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line} data-book63-part="same-open-book">
  <path d="M0 9q44-16 98-5 52-10 99 7v86q-51-12-99 2-44-11-98-1Z" fill={teal}/>
  <path d="M4 5q48-13 94-5 48-9 95 6v86q-56-9-95 1-44-11-94 0Z" fill={white}/>
  <path d="M98 0v91" fill="none" stroke={muted} strokeWidth="1.35"/>
  {focus==='page'&&<path d="M98 0q49-9 95 6v86q-56-9-95 1Z" fill="#d5e1cc" stroke={teal} data-book63-part="page"/>}
  <Lines x={15} y={20} w={62} n={7} step={8}/>
  {title&&<Word x={146} y={25} text={title} size={10.4}/>}
  {!children&&<Lines x={111} y={title?43:22} w={66} n={title?5:7} step={7}/>}
  {children}
 </g>
}
function ClosingBook({paperback=false,cover=false,spine=false}){
 const a=paperback?'M62 117q37-27 99-58l87 29q-28 10-37 34l-103 22Z':'M55 111 144 59l106 34-96 52-90-20Z'
 return <g {...line} data-book63-part="matched-closed-book">
  <path d={a} fill={paperback?teal:deep}/>
  <path d={paperback?'M67 109q39-25 95-59l87 28q-28 14-39 35l-101 23Z':'M60 102 145 57l103 33-96 50-89-21Z'} fill="#e8dfc1"/>
  <path d={paperback?'M65 102q40-24 95-58l91 30q-33 14-41 33l-100 22Z':'M55 100 144 49l106 33-97 53-91-19Z'} fill={cover?clay:teal} data-book63-part="outer-cover"/>
  <path d={paperback?'M65 104q7 2 5 11l38 19':'M55 100q-3 12 8 25l90 20'} fill="none" stroke={deep} strokeWidth="2.8"/>
  {spine&&<path d="M55 100l89-51 6 5-89 54q-5 2-6-8Z" fill={clay} stroke={ink} strokeWidth="1.35" data-book63-part="highlighted-spine"/>}
  <path d="M89 102l44-26 54 17-45 23Z" fill="none" stroke={white} strokeWidth="1.45"/>
  {spine&&<path d="M88 84H44l-16-15" fill="none" stroke={ink} strokeWidth="1.2"/>}
  {!paperback&&!spine&&!cover&&<path d="M249 82v10l-11 7" fill="none" stroke={clay} strokeWidth="2.3"/>}
  {paperback&&<path d="M250 75q-17 4-20 18" fill="none" stroke={clay} strokeWidth="1.65"/>}
 </g>
}
function Sheet({term}){
 const article=term==='article',headline=term==='headline',horoscope=term==='horoscope'
 return <><Desk/>
  <g {...line} data-book63-part="publication">
   <path d="M56 38l171-2 26 18v83l-194 3-6-89Z" fill={white}/>
   <path d="M226 36v18h27" fill="none" stroke={muted}/>
   <Word x={145} y={49} text="THE DAILY NOTE" size={9.5} weight={755}/>
   <path d="M67 59h174" stroke={muted} fill="none" strokeWidth="1.15"/>
   {horoscope?<><rect x="69" y="69" width="164" height="59" rx="3.5" fill="none" stroke={teal} strokeWidth="1.6"/>
    <circle cx="90" cy="98" r="14" fill={pale}/><path d="M82 92h16m-11 0v13m6-13v13m-11 0h16" stroke={teal} fill="none" strokeWidth="1.3"/>
    <Word x={161} y={79} text="GEMINI · THIS WEEK" size={9.4}/>
    <Word x={161} y={98} text="Make time for a friend" size={10.0} weight={530}/>
    <Lines x={114} y={116} w={93} n={1}/>
   </>:<>
    {article&&<rect x="68" y="64" width="98" height="63" rx="4" fill="#d5dfc7" stroke={teal} data-book63-part="one-article"/>}
    {headline&&<rect x="68" y="66" width="103" height="15" rx="3" fill="#d8c0a7" stroke={clay} data-book63-part="headline-title"/>}
    <Word x={118} y={74} text="A new city garden" size={10.0}/>
    <Word x={201} y={75} text="Local voices" size={8.5}/>
    <Lines x={80} y={87} w={67} n={5} step={6.4}/>
    <rect x="176" y="86" width="50" height="18" rx="3" fill={blue} stroke="none"/>
    <path d="M178 103l15-10 11 7 8-11 13 14Z" fill="#bdcfb2" stroke="none"/>
    <Lines x={175} y={113} w={53} n={3} step={5}/>
   </>}
  </g>
 </>;
}
function Bio({auto}){
 return <><Desk/>
  <g {...line}>
   <rect x="31" y="53" width="91" height="77" rx="4" fill={white}/>
   <Portrait x={74} y={83} s={.76}/>
   <Word x={76} y={117} text="Mina Hale" size={9.8}/>
   <path d="M128 93h29m-7-5 7 5-7 5" fill="none" stroke={muted} strokeWidth="1.8"/>
   <rect x="166" y="41" width="104" height="104" rx="5" fill={auto?teal:blue}/>
   <rect x="175" y="49" width="87" height="86" rx="4" fill="none" stroke={white} strokeWidth="1.3"/>
   <Word x={218} y={62} text={auto?'MY LIFE':'MINA’S LIFE'} size={11.5}/>
   <Portrait x={216} y={96} s={.62}/>
   <Word x={216} y={124} text={auto?'by Mina Hale':'by Alex Reed'} size={9.2}/>
  </g>
 </>;
}
function Device({x,y,w,h,title=false,tab=false}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <rect width={w} height={h} rx={tab?5:8} fill={deepDevice}/>
  <rect x="6" y="7" width={w-12} height={h-15} rx="4" fill={white}/>
  {title&&<Word x={w/2} y={20} text="THE MAP" size={8.5}/>}
  <Lines x={11} y={title?32:20} n={5} w={w-22} step={6.1}/>
  <path d={`M${w/2-9} ${h-4}h18`} stroke={white} strokeWidth="1.3"/>
 </g>
}
const deepDevice='#617d77'
function Media({term}){
 if(term==='e-reader')return <><Desk/>
  <Device x={105} y={43} w={93} h={102} title/>
  <path d="M92 138q-9-22 3-31 8-6 13 0l7 18m94 11q12-22 1-31-8-6-14 1l-8 19" fill={skin} {...line}/>
  <path d="M202 77h35l14-13" fill="none" stroke={ink} strokeWidth="1.65" data-book63-part="physical-device"/>
 </>;
 if(term==='e-book')return <><Desk/>
  <Device x={93} y={48} w={86} h={94} title/>
  <Device x={176} y={69} w={64} h={74} title tab/>
  <path d="M127 40q26-18 49 10m-8-2 8 2-1-7" stroke={teal} strokeWidth="1.6" fill="none"/>
  <circle cx="144" cy="32" r="6.8" fill={clay} data-book63-part="same-content"/>
 </>;
 return <><Desk/>
  <g {...line}><rect x="176" y="70" width="87" height="54" rx="5" fill={white}/><path d="M186 105h63" stroke={muted}/>
   <path d="M186 91h1m7-4v8m7-16v17m7-11v10m7-16v17m7-8v7m7-13v13m7-8v7m7-4h3" stroke={teal} strokeWidth="2.2" strokeLinecap="round"/>
   <Word x={220} y={114} text="Chapter 2" size={8.3}/></g>
  <Portrait x={104} y={108} s={1.4}/>
  <path d="M85 94q-2-26 19-27 23 1 22 25" fill="none" stroke={deepDevice} strokeWidth="4.2"/>
  <rect x="81" y="88" width="8" height="18" rx="3" fill={blue} {...line}/><rect x="123" y="87" width="8" height="18" rx="3" fill={blue} {...line}/>
 </>;
}
function Formats({term}){
 if(term==='article')return <Sheet term={term}/>;
 if(term==='autobiography'||term==='biography')return <Bio auto={term==='autobiography'}/>;
 if(['e-reader','audiobook','e-book'].includes(term))return <Media term={term}/>;
 if(term==='hardcover / hardback'||term==='paperback')return <><Desk/><ClosingBook paperback={term==='paperback'}/></>;
 if(term==='novel')return <><Desk/><OpenBook title="CHAPTER 3"/></>;
 if(term==='gossip magazine')return <><Desk/><g {...line}>
  <rect x="86" y="43" width="138" height="102" rx="5" fill={clay}/>
  <rect x="96" y="49" width="118" height="18" rx="3" fill={white}/>
  <Word x={155} y={59} text="SEEN & HEARD" size={13.1}/>
  <Portrait x={128} y={108} s={.9}/>
  <rect x="160" y="77" width="45" height="19" rx="3" fill={white}/>
  <Word x={183} y={86} text="Rumours" size={8.4}/><Lines x={159} y={108} n={4} w={45} step={5} color={white}/>
 </g></>;
 return <><Desk/><g {...line}>
  <rect x="44" y="52" width="109" height="85" rx="5" fill={teal}/>
  <rect x="53" y="59" width="92" height="67" rx="3" fill="none" stroke={white}/>
  <Word x={100} y={78} text="THE MAP" size={10.5}/><path d="M62 92h75m-75 8h51" stroke={white} fill="none"/>
  <path d="M169 134h95m-86-3v-17h17v17m8 0v-41h16v41m9 0V69h17v62" fill={blue} stroke={ink}/>
  <Word x={221} y={60} text="Copies sold" size={9.4}/><path d="M239 66v-9" stroke={clay} strokeWidth="1.7"/>
 </g></>;
}
function Symbol({type,x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  {type==='letter'?<><rect x="-14" y="-9" width="28" height="19" rx="2" fill={warm} {...line}/><path d="M-13-8 0 1l13-9" fill="none" {...line}/></>:
  type==='map'?<><path d="M-18-9-6-13l11 6 12-4v22l-12 4-11-6-12 4Z" fill={warm} {...line}/><path d="M-7-12v21M5-7v22M-14 2l7-5 9 9 9-5" fill="none" stroke={muted} strokeWidth="1.2"/></>:
  type==='tree'?<><path d="M0 10v-17" stroke={ink} strokeWidth="2.6"/><path d="M-9-3q-3-10 6-12 8-5 15 8 3 6-7 9-11 2-14-5Z" fill={teal} {...line}/></>:
  <><path d="M-14 11 2-11l12 22Z" fill={blue} {...line}/><path d="M-4-2l6-9 4 8" fill={white}/></>}
 </g>
}
function Genres({term}){
 if(term==='genre')return <><Desk/>
  {[['Fantasy',clay,'map'],['History',blue,'letter'],['Nature',teal,'tree']].map(([name,fill,shape],j)=><g key={name} {...line}>
   <rect x={43+76*j} y="51" width="64" height="84" rx="4" fill={fill}/>
   <Word x={75+76*j} y={69} text={name} size={10.1}/>
   <Symbol type={shape} x={75+76*j} y={99} s={.71}/>
  </g>)}
 </>;
 const self=term==='self-help',facts=term==='nonfiction / non-fiction'
 return <><Desk/>
  <OpenBook title={self?'BUILD A HABIT':facts?'RIVER FACTS':'THE LOST MAP'}>
   {facts?<><Symbol type="mountain" x={148} y={54} s={1.18}/><Lines x={112} y={73} w={62} n={2} step={7}/></>:
    self?<><path d="m113 45 4 4 8-8m-12 18 4 4 8-8m-12 19 4 4 8-8" fill="none" stroke={teal} strokeWidth="1.8"/><Lines x={132} y={45} w={50} n={3} step={14}/></>:
    <><Symbol type="map" x={150} y={58} s={1.22}/><Lines x={109} y={77} w={63} n={1}/></>}
  </OpenBook>
 </>;
}
function Plot({story}){
 return <><Desk/>
  {story?<OpenBook title="THE LOST MAP">
   <Symbol type="map" x={152} y={54} s={.86}/><Lines x={112} y={76} w={64} n={2} step={7}/>
  </OpenBook>:
   <g {...line}>
    {[['Lose it','map'],['Search','tree'],['Find it','map']].map(([l,type],i)=><g key={l}>
     <rect x={37+i*81} y="63" width="68" height="64" rx="5" fill={i%2?card:white}/>
     <Symbol type={type} x={70+81*i} y={88} s={.85}/>
     <Word x={70+81*i} y={114} text={l} size={10.5}/>
    </g>)}
    <path d="M106 91h12m-6-4 6 4-6 4m75-4h12m-5-4 5 4-5 4" stroke={muted} strokeWidth="1.8" fill="none"/>
   </g>}
 </>;
}
function Parts({term}){
 if(term==='headline'||term==='horoscope')return <Sheet term={term}/>;
 if(term==='cover'||term==='spine')return <><Desk/><ClosingBook cover={term==='cover'} spine={term==='spine'}/></>;
 if(term==='plot'||term==='story')return <Plot story={term==='story'}/>;
 const illustration=term==='illustration',chapter=term==='chapter'
 return <><Desk/><OpenBook focus={term} title={chapter?'CHAPTER 2':null}>
  {illustration?<><rect x="111" y="20" width="68" height="37" rx="4" fill="#d8e2c9" stroke={teal} data-book63-part="art-inside-book"/>
   <Symbol type="mountain" x={146} y={38} s={1.45}/><Lines x={113} y={71} w={63} n={3} step={6}/></>:
   <><Lines x={112} y={chapter?45:22} w={65} n={chapter?4:6} step={8}/><Word x={173} y={81} text={chapter?'19':'18'} size={9.1}/>
    {chapter&&<path d="M105 34h83" stroke={clay} strokeWidth="1.45" data-book63-part="chapter-break"/>}</>}
 </OpenBook></>;
}
function Opinion({term}){
 if(term==='page-turner')return <><Desk night/>
  <path d="M24 34h57v49H24Z" fill="#adbfaf" {...line}/><path d="M53 34v49m-29-24h57" stroke={paper} fill="none"/>
  <path d="M62 49q-10 0-11 9-6-8 2-13 6-2 9 4Z" fill={white}/>
  <Portrait x={128} y={113} s={1.28}/><OpenBook x={99} y={99} s={.53}/><ellipse cx="110" cy="128" rx="7" ry="4.5" fill={skin} {...line}/><ellipse cx="203" cy="127" rx="7" ry="4.5" fill={skin} {...line}/>
  <path d="M238 132h31m-15-4V56m-19 7 6-26h27l8 26Z" fill={warm} {...line}/>
 </>;
 if(term==='highbrow')return <><Desk/>
  <rect x="56" y="45" width="193" height="93" rx="5" fill={white} {...line}/>
  <rect x="65" y="53" width="48" height="75" rx="3" fill={teal} {...line}/>
  <path d="M72 75l13-13 8 10 13-7-4 20-17 8Z" fill={clay} {...line}/><path d="M73 111h33m-33 7h26" fill="none" stroke={white} strokeWidth="1.4"/>
  <Word x={180} y={64} text="THE LITERARY ESSAY" size={10.2}/>
  <Word x={179} y={81} text="Structure and symbolism" size={8.9} weight={540}/>
  <Lines x={126} y={97} w={103} n={5} step={5.4}/>
 </>;
 return <><Desk/>
  <rect x="53" y="58" width="70" height="84" rx="4" fill={teal} {...line}/>
  <Word x={88} y={72} text="THE MAP" size={9.5}/><Symbol type="map" x={87} y={106} s={1.02}/>
  {['“An absorbing story.”','“Beautifully written.”'].map((text,i)=><g key={text} {...line}>
   <path d={`M${137} ${58+i*37}h112v24h-112l-8 4 8-11Z`} fill={white}/>
   <Word x={192} y={70+i*37} text={text} size={9.75}/>
  </g>)}
 </>;
}
export function Books63Context({term}){
 const art=formats.includes(term)?<Formats term={term}/>:genres.includes(term)?<Genres term={term}/>:parts.includes(term)?<Parts term={term}/>:<Opinion term={term}/>
 return <VocabSvgCanvas bg={paper}><g data-books63-art={term}>
  {art}<path d="M0 157h304v35H0Z" fill="#eff0e1"/>
  <Word x={152} y={178} text={captions[term]} size={captions[term].length>48?10.4:11.6}/>
 </g></VocabSvgCanvas>
}
