import {VocabSvgCanvas} from '../VocabVectorPrimitives'
import {transfer38Example} from './finance38Transfer.js'

const ink='#43595a',paper='#f6f1df',bg='#e7eadc',wash='#d4dfcc',lineColor='#91ab9a',sage='#a3bca9',sea='#739197',sand='#c8aa87',warn='#a4604f'
const line={stroke:ink,strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}
const cash=n=>`$${n}`
const recorded=[
 'money','credit card','debit card','balance','bank statement','overdraft','transfer','withdrawal',
 'bill / bills','budget','expenditure','fee','invoice','outlay','debt','get into debt','interest','interest rate',
 'break even','change money','economic downturn','exchange rate','make a loss','stock exchange',
]
export const finance38StaticTerms=Object.freeze(recorded)

function Type({x=152,y,size=13,t,align='middle',weight=670,col=ink}){
 return <text x={x} y={y} textAnchor={align} fontSize={size} fontFamily="system-ui,sans-serif" fontWeight={weight} fill={col}>{t}</text>
}
function Chip({x,y,w=98,h=46,num,t,c=wash}){
 return <g {...line}><rect x={x-w/2} y={y-h/2} width={w} height={h} rx="7" fill={c}/>
 {t&&<Type x={x} y={y-h*.13} size={11} t={t}/>}<Type x={x} y={t?y+h*.29:y+6} size={t?17:19} t={num}/></g>
}
function Arrow({x,y,w=42,c=warn}){
 return <path d={`M${x} ${y}h${w}m-8-7 8 7-8 7`} fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
}
function Note({x,y,s=1,symbol='$'}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <rect x="-42" y="-23" width="84" height="46" rx="6" fill={sage}/>
  <path d="M-35-15h70v30h-70Z" fill="none" stroke={lineColor}/>
  <circle cy="0" r="12" fill={paper}/>
  <Type x={0} y={5} size={15} t={symbol}/>
 </g>
}
function Card({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <rect x="-40" y="-26" width="80" height="52" rx="6" fill={sea}/><rect x="-29" y="-9" width="15" height="13" rx="2" fill={sand}/>
  <path d="M-27 14h20m7 0h12m7 0h8" fill="none" stroke={paper} strokeWidth="2"/>
 </g>
}
function CashForms({broad}){
 return <>
  <path d="M19 111h266v16H19Z" fill={sand} {...line}/>
  <Note x={broad?74:126} y={87} s={broad?.87:1.24}/>
  {broad?<><Chip x={219} y={85} num="$120" t="In the bank" w={111}/><path d="M146 112q13-20 44-7" fill="none" stroke={lineColor} strokeWidth="2"/></>:<g {...line}><ellipse cx="196" cy="100" rx="19" ry="6" fill={sand}/><ellipse cx="196" cy="94" rx="19" ry="6" fill="#d3bf94"/><ellipse cx="221" cy="106" rx="12" ry="4" fill="#d3bf94"/></g>}
  <Type y={157} size={13} t={broad?'What you can spend':'Coins and notes'} />
 </>
}
function Payment({credit}){
 return <g data-finance38-purchase={credit?'owed':'bank'}>
  <Card x={152} y={47} s={.85}/>
  <Type y={100} t="A $30 purchase" size={15}/>
  <Chip x={74} y={133} num={credit?'$0':'$120'} t={credit?'Owed before':'In the account'}/>
  <Arrow x={131} y={131}/><Chip x={230} y={133} num={credit?'$30':'$90'} t={credit?'Owed after':'In the account'} c={credit?'#e2c6b2':wash}/>
  <Type y={176} size={12} t={credit?'Pay back later':'Taken from the account'}/>
 </g>
}
const activity=[['Start','$100'],['Deposit','+$50'],['Purchase','−$30'],['Left','$120']]
function Ledger({statement}){
 return <>
  <rect x="40" y="24" width="224" height="145" rx="9" fill={paper} {...line}/>
  <path d="M40 54h224m-105 13v68" stroke={lineColor} fill="none" strokeWidth="1.5"/>
  <Type y={44} size={14} t={statement?'April account activity':'Account now'}/>
  {(statement?activity:activity.filter((_,i)=>i===3)).map(([name,n],i)=>statement?
   <g key={name}><Type x={64} y={77+i*23} size={12} t={name} align="start"/>
   <Type x={226} y={77+i*23} size={13} t={n} align="end"/><path d={`M58 ${83+i*23}h186`} stroke={lineColor} opacity=".63"/></g>:
   <g key={name}><rect x="67" y="72" width="170" height="70" rx="8" fill={wash} stroke={ink} strokeWidth="1.6"/><Type y={95} t="Amount left" size={13}/><Type y={125} t={n} size={30}/></g>)}
 </>
}
const stages={
 overdraft:{left:'$20',right:'−$10',title:'A $30 payment goes through',delta:'Below zero'},
 withdrawal:{left:'$120',right:'$90',title:'$30 taken out in cash',delta:'Amount still in the account'},
 'get into debt':{left:'$0',right:'$40',title:'Borrow $40',delta:'Now you owe $40'},
 debt:{left:'$40',right:'$40',title:'Amount still owed',delta:'Not yet paid back'},
}
function Stages({kind}){
 const {left,right,title,delta}=stages[kind],debt=kind.includes('debt')
 return <g data-finance38-stage={kind}>
  <Type y={62} t={title} size={16}/>
  {kind==='debt'?<Chip x={152} y={111} num={left} t="To pay back" w={154} h={66} c="#e4ccae"/>:<>
   <Chip x={75} y={112} num={left} t={debt?'Owed before':'Before'}/>
   <Arrow x={130} y={113}/>
   <Chip x={230} y={112} num={right} t={debt?'Owed after':'After'} c={kind==='overdraft'?'#e2c6b2':wash}/>
  </>}
  <Type y={165} t={delta}/>
 </g>
}
function TransferStill(){
 const {from,to,amount}=transfer38Example
 return <g data-finance38-pair="">
  <Chip x={76} y={91} num={`${cash(from)} → ${cash(from-amount)}`} t="Account A" w={122} h={78}/>
  <Chip x={228} y={91} num={`${cash(to)} → ${cash(to+amount)}`} t="Account B" w={122} h={78}/>
  <Arrow x={128} y={144} w={49}/>
  <Type y={174} t={cash(amount)} size={18}/>
 </g>
}
const docs={
 'bill / bills':{name:'Table 4',a:'Soup',b:'Sandwich',total:'$12',caption:'What the customer needs to pay'},
 invoice:{name:'Studio → Client',a:'Design work',b:'Due May 20',total:'$120',caption:'A business requests payment'},
 budget:{name:'Plan for May',a:'Supplies',b:'Up to $80',total:'$80',caption:'Money set aside before spending'},
 expenditure:{name:'May spending',a:'Supplies',b:'Actually paid',total:'$65',caption:'Money that was spent'},
 fee:{name:'Course signup',a:'Registration',b:'Service charge',total:'$20',caption:'A charge for a service'},
 outlay:{name:'New workshop',a:'Equipment',b:'First payment',total:'$350',caption:'Money paid for the equipment'},
}
function DocObject({kind}){
 const mono={fill:'none',stroke:sea,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
 return <g transform="translate(207 81)" {...mono}>
  {kind==='bill / bills'?<><path d="M-23 15h46M-19 10q2-18 19-18t19 18Zm15-18q0-7 4-7t4 7" fill={wash}/><path d="M-23 15h46"/></>:
   kind==='invoice'?<><path d="M-21-12h42V13h-42Z" fill={sand}/><path d="M-21-12 0 2l21-14m-27 24-14-8m26 8 14-8"/></>:
   kind==='budget'?<><rect x="-20" y="-15" width="40" height="31" rx="3" fill={wash}/><path d="M-20-5h40m-29-12v6m18-6v6m-19 12h6m4 0h5m5 0h5m-25 7h6m4 0h5m5 0h5"/><rect x="6" y="4" width="11" height="9" rx="2" fill={sand}/></>:
   kind==='expenditure'?<><path d="M-12-17h24v33l-4-2-4 2-4-2-4 2-4-2-4 2Z" fill={wash}/><path d="M-8-10h15m-15 6h15m-12 10 4 3 7-7" strokeWidth="2.1"/></>:
   kind==='fee'?<><path d="M-21-10h42v7c-8 0-8 8 0 8v7h-42v-7c8 0 8-8 0-8Z" fill={sand}/><path d="M3-7v3m0 4v3m0 4v3"/></>:
   <><rect x="-25" y="-12" width="50" height="25" rx="4" fill={wash}/><path d="M-7-12v-6H7v6m-32 9h50m-6 0v8h-7V-3m-24 0v8h-7V-3"/></>}
 </g>
}
function Document({kind}){
 const r=docs[kind]
 return <g data-finance38-document={kind} {...line}>
  <rect x="42" y="25" width="220" height="130" rx="8" fill={paper}/>
  <path d="M42 55h220m-202 59h184" stroke={lineColor} fill="none"/>
  <Type y={46} t={r.name} size={14}/>
  <Type x={64} y={76} t={r.a} size={13} align="start"/><Type x={64} y={99} t={r.b} size={12} align="start"/>
  <DocObject kind={kind}/><Type x={237} y={142} t={r.total} size={24} align="end"/>
  <Type y={176} t={r.caption} size={12}/>
 </g>
}
function Interest({percent}){
 return <g data-finance38-interest={percent?'percent':'amount'}>
  <Type y={45} t="One-year example" size={14}/>
  <Chip x={70} y={97} num="$100" t="Borrowed" w={100}/>
  <Arrow x={127} y={97} w={47}/>
  <Chip x={232} y={97} num="$105" t="Repaid" w={100}/>
  <Type y={156} t={percent?'5% per year':'$5 extra'} size={24} col={warn}/>
 </g>
}
function Profit({loss}){
 return <g data-finance38-result={loss?'loss':'equal'}>
  <Chip x={76} y={77} num={loss?'$50':'$60'} t="Earned" w={111} h={64}/>
  <Chip x={228} y={77} num="$60" t="Spent" w={111} h={64}/>
  <Type x={152} y={91} t="−" size={27}/>
  <path d="M105 125h94" stroke={lineColor} strokeWidth="3"/>
  <Type y={161} t={loss?'−$10':'$0'} size={30} col={loss?warn:ink}/>
 </g>
}
function Exchange({price}){
 return <>
  <Note x={72} y={92} symbol="$" s={.93}/><Note x={230} y={92} symbol="€" s={.93}/><Arrow x={123} y={92} w={57}/>
  <Type y={49} t="Example only" size={13}/>
  <Type x={72} y={143} t={price?'1 USD':'$10'} size={19}/><Type x={230} y={143} t={price?'0.90 EUR':'€9'} size={19}/>
 </>
}
function Market({downturn}){
 const values=downturn?['Fewer orders','Less output','Fewer jobs']:['Buy order','Match orders','Sell order']
 return <g data-finance38-market={downturn?'decline':'matching'}>
  {values.map((t,i)=>{
   const x=59+i*93
   return <g key={t} {...line}><rect x={x-38} y="57" width="76" height="68" rx="7" fill={i===1?sage:paper}/>
    {downturn?<path d={`M${x-22} 73l14 11 12-4 18 22m-1-10 1 10-10-1`} fill="none" stroke={warn} strokeWidth="2.6"/>:
     <path d={`M${x-18} 75h36v32h-36Zm7 9h22m-22 8h16m-16 8h19`} fill="none" stroke={sea} strokeWidth="1.8"/>}
    <Type x={x} y={147} t={t} size={10.8}/>
   </g>
  })}
  {!downturn&&<><Arrow x={96} y={93} w={14}/><path d="M209 93h-14m6-6-6 6 6 6" fill="none" stroke={warn} strokeWidth="2.5" strokeLinecap="round"/></>}
  <Type y={35} t={downturn?'Economy slows':'Company shares'} size={15}/>
 </g>
}
export function Finance38Art({kind}){
 return <VocabSvgCanvas bg={bg}><g data-finance38-art={kind}>
  <path d="M0 183h304" stroke="#c6d0bf" strokeWidth="1.5"/>
  {kind==='money'?<CashForms broad/>:kind==='credit card'||kind==='debit card'?<Payment credit={kind==='credit card'}/>:kind==='balance'||kind==='bank statement'?<Ledger statement={kind==='bank statement'}/>:stages[kind]?<Stages kind={kind}/>:kind==='transfer'?<TransferStill/>:docs[kind]?<Document kind={kind}/>:kind==='interest'||kind==='interest rate'?<Interest percent={kind==='interest rate'}/>:kind==='break even'||kind==='make a loss'?<Profit loss={kind==='make a loss'}/>:kind==='change money'||kind==='exchange rate'?<Exchange price={kind==='exchange rate'}/>:<Market downturn={kind==='economic downturn'}/>}
 </g></VocabSvgCanvas>
}
