import * as THREE from 'three';
import type { StageDirectorPlan } from './environments3d';
import { addPooledBox, addPooledCyl, addPooledPlane, addPooledSphere, getPooledStdMat } from './geoMatPool';

export type SceneSetKind =
  | 'pub' | 'home-goods' | 'deli' | 'checkout' | 'fitting-room' | 'shoe-store'
  | 'clothing-return' | 'parcel-counter' | 'hair-salon' | 'market-stall'
  | 'bank' | 'apartment-tour' | 'leasing'
  | 'move-in' | 'maintenance-kitchen' | 'building-lobby' | 'subway-platform'
  | 'car-pickup' | 'car-ride' | 'gas-station' | 'airport-checkin' | 'plane-row'
  | 'border-booth' | 'rental-counter' | 'hotel-desk' | 'airport-gate' | 'baggage-desk'
  | 'pharmacy' | 'exam-room'
  | 'clinic-reception' | 'document-desk' | 'lecture-hall' | 'seminar-room' | 'library-table' | 'faculty-office' | 'interview-room' | 'parking-lot' | 'storm-apartment' | 'standup-board' | 'presentation-room' | 'cafe-pickup'
  | 'restaurant-street' | 'changing-street' | 'bookstore-street' | 'compost-kitchen' | 'phone-cafe' | 'photo-patio' | 'phone-lounge'
  | 'matcha-counter' | 'sandwich-tip-counter' | 'grocery-kitchen' | 'backyard-patio' | 'secondhand-living-room' | 'riverfront-park' | 'iced-coffee-table' | 'packed-trip-room' | 'tea-kitchen' | 'moving-kitchen' | 'stapler-breakroom' | 'ramen-counter' | 'subway-entrance' | 'camera-cafe' | 'precall-office' | 'summit-lobby' | 'paint-sample-street' | 'paint-test-room' | 'rainy-office-lobby' | 'walking-park';

// Share the established stage material palette rather than expanding the global GPU pool.
const palette: Record<string,[string,number,number]> = {
  "#b3ed45":["#b3ed45",.78,.02],
  "#6b8373":["#6b8373",.72,.04],
  "#8a6242": [
    "#8c6343",
    0.64,
    0.05
  ],
  "#f5f0e7": [
    "#f5f0e7",
    0.4,
    0.04
  ],
  "#cfd6df": [
    "#cfd6df",
    0.32,
    0.68
  ],
  "#323b45": [
    "#323b45",
    0.35,
    0.4
  ],
  "#5c829e": [
    "#5c829e",
    0.58,
    0.08
  ],
  "#558158": [
    "#558158",
    0.62,
    0.02
  ],
  "#d69649": [
    "#d69649",
    0.55,
    0.02
  ],
  "#c99e6e": [
    "#c99e6e",
    0.84,
    0.01
  ],
  "#493d36": [
    "#4a3d33",
    0.7,
    0.2
  ],
  "#d4ae86": [
    "#d4ae86",
    0.5,
    0.02
  ],
  "#f5f3ee": [
    "#f5f3ee",
    0.9,
    0.01
  ],
  "#e6e2da": [
    "#e6e2da",
    0.64,
    0.04
  ],
  "#f6efe4": [
    "#f6efe4",
    0.92,
    0.01
  ],
  "#d8c8b4": [
    "#d6c6b2",
    0.68,
    0.03
  ],
  "#4d7ea8": [
    "#4b79a1",
    0.72,
    0.02
  ],
  "#e6ecf2": [
    "#e6ecf2",
    0.86,
    0.02
  ],
  "#d6c6b2": [
    "#d6c6b2",
    0.68,
    0.03
  ],
  "#dceaf5": [
    "#d8e6f0",
    0.2,
    0.15
  ],
  "#f3f5f8": [
    "#f3f5f8",
    0.9,
    0.01
  ]
};
const m = (hex:string) => {
  const color=palette[hex];
  if(!color) throw new Error('Undirected material: '+hex);
  return getPooledStdMat(...color);
};
const wood = () => m('#8a6242');
const white = () => m('#f5f0e7');
const steel = () => m('#cfd6df');
const dark = () => m('#323b45');
const blue = () => m('#5c829e');
const green = () => m('#558158');
const gold = () => m('#d69649');

function room(g:THREE.Group, wall:string, floor:string) {
  addPooledPlane(g,26,12,m(floor),0,0,0,true).rotation.x=-Math.PI/2;
  addPooledPlane(g,26,6,m(wall),0,3,-1.82,true);
  addPooledBox(g,26,.085,.04,white(),0,.042,-1.78,false,true);
}
function shelf(g:THREE.Group,x:number,w:number,rows:number,z=-1.53) {
  addPooledBox(g,w,1.9,.25,wood(),x,.95,z-.07);
  for(let i=0;i<rows;i++)addPooledBox(g,w,.04,.4,white(),x,.38+i*(1.42/(rows-1)),z+.06);
}
function counter(plan:StageDirectorPlan, g:THREE.Group) {
  const dir=plan.deskOwnerSide==='left'?1:-1;
  const c=new THREE.Group();
  const twoCustomers=plan.blocking==='counter-chat';
  c.position.set(twoCustomers?0:-.18*dir,0,twoCustomers?-.23:-.08);
  c.rotation.y=twoCustomers?0:.22*dir;
  c.name='directed-counter';
  const width=twoCustomers?.82:1.16;
  addPooledBox(c,width,.9,.44,wood(),0,.45,0).name='counter-solid';
  addPooledBox(c,width+.06,.045,.5,white(),0,.922,0);
  g.add(c);return c;
}
function terminal(g:THREE.Group,x:number,y:number,z:number) {
  const pad=addPooledBox(g,.12,.025,.09,dark(),x,y+.018,z);
  pad.name='payment-terminal';
  addPooledBox(g,.085,.006,.055,blue(),x,y+.034,z-.012);
  for(let i=0;i<3;i++)addPooledBox(g,.014,.006,.012,white(),x-.025+i*.025,y+.034,z+.028);
}
function paper(g:THREE.Group,x:number,y:number,z:number,name='receipt') {
  const sheet=addPooledBox(g,.095,.002,.15,white(),x,y,z);
  sheet.name=name;
  for(let i=0;i<4;i++)addPooledBox(g,.065,.002,.003,dark(),x,y+.002,z-.045+i*.025,false,false);
}
function phone(g:THREE.Group,x:number,y:number,z:number) {
  const body=addPooledBox(g,.072,.012,.14,dark(),x,y+.008,z);
  body.name='phone';addPooledBox(g,.063,.003,.123,blue(),x,y+.016,z,false,false);
}
function cup(g:THREE.Group,x:number,y:number,z:number,color:string,name:string) {
  const glass=addPooledCyl(g,.041,.033,.12,14,m(color),x,y+.06,z);
  glass.name=name;
  addPooledCyl(g,.043,.043,.014,14,white(),x,y+.121,z);
  return glass;
}
function parcel(g:THREE.Group,x:number,y:number,z:number,w:number,h:number,d:number,label:boolean) {
  const box=addPooledBox(g,w,h,d,m('#c99e6e'),x,y+h*.5,z);
  box.name=label?'labeled-return-box':'return-box';
  addPooledBox(g,.024,.003,d,white(),x,y+h+.002,z);
  if(label)addPooledBox(g,w*.45,.003,d*.4,white(),x+w*.17,y+h+.003,z);
}
function garment(g:THREE.Group,x:number,y:number,z:number,color:string,scale=1) {
  const top=new THREE.Group();top.position.set(x,y,z);top.scale.setScalar(scale);
  const fabric=m(color);
  addPooledBox(top,.25,.34,.035,fabric,0,-.16,0);
  for(const side of [-1,1]){
    const sleeve=addPooledBox(top,.095,.29,.032,fabric,side*.151,-.10,0);
    sleeve.rotation.z=side*.39;
  }
  addPooledBox(top,.13,.024,.04,white(),0,.015,0);
  g.add(top);return top;
}
function rack(g:THREE.Group,x:number,z:number) {
  const r=new THREE.Group();r.position.set(x,0,z);
  addPooledBox(r,1.0,.035,.035,steel(),0,1.65,0);
  for(const side of [-1,1])addPooledBox(r,.035,1.65,.035,steel(),side*.49,.825,0);
  const colors=['#5c829e','#558158','#c99e6e','#323b45'];
  for(let i=0;i<4;i++)garment(r,-.36+i*.24,1.55,0,colors[i],.85);
  g.add(r);
}
function displayShoe(g:THREE.Group,x:number,y:number,z:number,color:string) {
  addPooledBox(g,.23,.025,.093,white(),x,y+.013,z);
  const upper=addPooledSphere(g,.1,10,8,m(color),x,y+.054,z);
  upper.scale.set(.11,.052,.044);
  addPooledBox(g,.046,.007,.063,white(),x-.02,y+.092,z);
}
function salonChair(g:THREE.Group,plan:StageDirectorPlan) {
  const slot=plan.deskOwnerSide==='right'?plan.rightSlots[0]:plan.leftSlots[0];
  const chair=new THREE.Group();chair.name='salon-chair';chair.position.set(slot.x,0,slot.z);chair.rotation.y=slot.rotY;
  addPooledCyl(chair,.25,.25,.025,14,steel(),0,.015,0);
  addPooledCyl(chair,.044,.044,.35,14,steel(),0,.19,0);
  addPooledBox(chair,.48,.10,.46,dark(),0,.405,-.03);
  const back=addPooledBox(chair,.48,.47,.10,dark(),0,.67,-.24);back.rotation.x=-.08;
  for(const x of [-.28,.28])addPooledBox(chair,.075,.065,.36,dark(),x,.62,-.015);
  addPooledBox(chair,.33,.032,.21,steel(),0,.21,.30);
  g.add(chair);
}


function luggage(g:THREE.Group,x:number,z:number,h=.57,color='#5c829e',name='suitcase'){
  const bag=addPooledBox(g,.37,h,.24,m(color),x,h*.5+.035,z);bag.name=name;
  for(const a of [-.125,.125]){
    addPooledCyl(g,.035,.035,.025,14,dark(),x+a,.034,z).rotation.x=Math.PI/2;
    addPooledBox(g,.015,.18,.016,steel(),x+a*.55,h+.12,z);
  }
  addPooledBox(g,.15,.03,.028,dark(),x,h+.22,z);
}
function seat(g:THREE.Group,x:number,z:number,color='#323b45',height=.40,rotation=0){
  const chair=new THREE.Group();chair.position.set(x,0,z);chair.rotation.y=rotation;chair.name='vehicle-seat';
  addPooledBox(chair,.49,.13,.43,m(color),0,height-.045,0);
  const back=addPooledBox(chair,.49,.60,.13,m(color),0,height+.30,-.24);
  back.rotation.x=-.10;
  addPooledBox(chair,.31,.18,.13,m(color),0,height+.68,-.27);
  for(const a of [-.27,.27])addPooledBox(chair,.052,.06,.38,steel(),a,height+.20,-.04);
  // Weight-bearing legs connect the cushion to the floor. The original
  // generic seat suspended the whole seat assembly in mid-air.
  const supportH=height-.11;
  for(const x of [-.18,.18])for(const z of [-.15,.13]){
    addPooledBox(chair,.045,supportH,.045,steel(),x,supportH/2,z).name='seat-floor-support';
  }
  g.add(chair);return chair;
}
// The wheel's grip targets are geometry-local and travel with the set.
function buildSteeringWheel(wheel:THREE.Group,rotation:number){
  wheel.rotation.y=rotation;
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    const rim=addPooledBox(wheel,.064,.032,.032,dark(),.147*Math.cos(a),.147*Math.sin(a),0);
    rim.rotation.z=a+Math.PI/2;
  }
  addPooledBox(wheel,.23,.038,.032,dark(),0,0,0);
  addPooledBox(wheel,.038,.14,.032,dark(),0,-.063,0);
  addPooledBox(wheel,.072,.065,.041,steel(),0,0,0);
  for(const [side,x] of [['L',.135],['R',-.135]] as const){
    const grip=new THREE.Object3D();grip.name='driver-grip-'+side;
    grip.position.set(x,.055,-.018);wheel.add(grip);
  }
}
function numberLabel(g:THREE.Group,value:string,x:number,y:number,z:number,scale=.12){
  const masks:Record<string,number[]>={'0':[0,1,2,3,4,5],'1':[1,2],'2':[0,1,6,4,3],'3':[0,1,6,2,3],'4':[5,6,1,2],'5':[0,5,6,2,3],'6':[0,5,6,4,2,3],'7':[0,1,2],'8':[0,1,2,3,4,5,6],'9':[0,1,2,3,5,6]};
  const segments=[[0,.50,.64,.105],[.36,.25,.105,.46],[.36,-.25,.105,.46],[0,-.50,.64,.105],[-.36,-.25,.105,.46],[-.36,.25,.105,.46],[0,0,.64,.105]];
  const group=new THREE.Group();group.position.set(x,y,z);group.name='sign-'+value;
  for(let i=0;i<value.length;i++)for(const j of masks[value[i]]||[]){
    const [sx,sy,w,h]=segments[j];addPooledBox(group,w*scale,h*scale,.008,white(),(i-(value.length-1)/2)*scale+sx*scale,sy*scale,0,false,false);
  }
  g.add(group);return group;
}
function kitchen(g:THREE.Group,leak=false){
  // Appliances remain at the same positions for maintenance and later walkthrough.
  addPooledBox(g,.68,1.68,.52,steel(),-1.30,.84,-1.34).name='refrigerator';
  addPooledBox(g,.62,.052,.54,dark(),-1.30,1.16,-1.32);
  addPooledBox(g,.035,.29,.045,dark(),-1.07,.80,-1.04);
  addPooledBox(g,.035,.21,.045,dark(),-1.07,1.42,-1.04);
  addPooledBox(g,1.60,.88,.49,wood(),.55,.44,-1.36);
  addPooledBox(g,1.67,.044,.56,white(),.55,.90,-1.36);
  addPooledBox(g,.42,.037,.34,steel(),.63,.927,-1.29).name='kitchen-sink';
  addPooledBox(g,.34,.015,.26,dark(),.63,.948,-1.29);
  addPooledCyl(g,.018,.018,.17,14,steel(),.63,1.03,-1.52);
  addPooledBox(g,.035,.035,.17,steel(),.63,1.12,-1.45);
  if(leak){
    // The active water leak is represented visibly, not as an invisible flag.
    addPooledBox(g,.42,.52,.04,dark(),.63,.39,-1.086).name='open-sink-cabinet';
    addPooledCyl(g,.035,.035,.32,14,steel(),.63,.45,-1.02);
    const valve=addPooledCyl(g,.065,.065,.022,14,steel(),.74,.33,-.98);valve.rotation.x=Math.PI/2;valve.name='shut-off-valve';
    const puddle=addPooledSphere(g,.2,10,8,blue(),.63,.009,-.75);puddle.scale.set(.33,.009,.23);puddle.name='water-puddle';
  }
}
function carExterior(g:THREE.Group){
  const car=new THREE.Group();car.position.set(0,0,-1.04);car.name='white-sedan';
  addPooledBox(car,2.15,.36,.65,white(),0,.42,0);
  const front=addPooledBox(car,.62,.16,.65,white(),-.88,.60,0);front.rotation.z=.02;
  addPooledBox(car,1.04,.38,.57,steel(),-.13,.76,0);
  addPooledBox(car,1.02,.33,.585,blue(),-.13,.77,0).name='sedan-windows';
  addPooledBox(car,1.13,.055,.62,white(),-.13,.97,0);
  for(const x of [-.72,.75]){
    const wheel=addPooledCyl(car,.20,.20,.13,14,dark(),x,.205,.34);wheel.rotation.x=Math.PI/2;
    const hub=addPooledCyl(car,.09,.09,.14,14,steel(),x,.205,.35);hub.rotation.x=Math.PI/2;
  }
  addPooledBox(car,.65,.055,.62,white(),.83,.69,0);
  const trunk=new THREE.Group();trunk.name='sedan-trunk';trunk.position.set(.56,.70,0);trunk.rotation.z=0;
  addPooledBox(trunk,.62,.055,.62,white(),.30,0,0).name='trunk-lid';
  car.add(trunk);g.add(car);
}

/** Dedicated renderable sets; a named mesh is a tangible scene object, not a
 * label claiming that a generic background depicts it. */
export function buildSpecificSet(g:THREE.Group,plan:StageDirectorPlan) {
  const set=plan.setKind;
  if(!set)return;
  const setGroup=new THREE.Group();setGroup.name='set-'+set;g.add(setGroup);
  const s=setGroup;
  switch(set){
    case 'pub': {
      room(s,'#493d36','#8a6242');
      for(const x of [-1.12,0,1.12]){
        shelf(s,x,1.02,3);
        for(let j=0;j<3;j++)for(let i=0;i<5;i++){
          const bx=x-.35+i*.17,y=.42+j*.71;
          addPooledCyl(s,.035,.035,.18,14,[green(),gold(),blue()][(i+j)%3],bx,y+.09,-1.42);
          addPooledCyl(s,.014,.014,.065,14,dark(),bx,y+.21,-1.42);
        }
      }
      const c=counter(plan,s);
      for(const x of [-.34,-.15]){
        const tap=addPooledCyl(c,.023,.023,.34,14,steel(),x,1.12,-.14);
        tap.name='beer-tap';addPooledBox(c,.065,.028,.14,steel(),x,1.29,-.08);
        addPooledBox(c,.042,.16,.035,wood(),x,1.4,-.14);
      }
      cup(c,.05,.95,.09,'#d69649','ipa-glass');
      cup(c,.23,.95,.09,'#d4ae86','ginger-mocktail');
      terminal(c,.44,.95,-.09);paper(c,.38,.947,.13);
      break;
    }
    case 'home-goods': {
      room(s,'#f5f3ee','#e6e2da');
      for(const x of [-1.34,0,1.34]){
        shelf(s,x,1.22,4);
        for(let row=0;row<4;row++)for(let i=0;i<5;i++){
          const item=addPooledBox(s,.17,.23,.1,[white(),blue(),gold()][(i+row)%3],x-.43+i*.21,.51+row*.47,-1.39);
          item.name=row===1?'adhesive-strip-package':'home-goods-package';
          if(row===2){addPooledBox(s,.12,.04,.12,white(),x-.43+i*.21,.61+row*.47,-1.27).name='power-strip';}
        }
      }
      const sign=addPooledBox(s,.42,.32,.055,blue(),0,2.08,-1.3);sign.name='aisle-nine-sign';
      // Seven-segment number 9 on the aisle marker.
      for(const [x,y,w,h] of [[0,2.19,.13,.022],[.057,2.14,.022,.09],[-.057,2.14,.022,.09],[0,2.09,.13,.022],[.057,2.04,.022,.09],[0,1.99,.13,.022]])addPooledBox(s,w,h,.006,white(),x,y,-1.267,false,false);
      break;
    }
    case 'deli': {
      room(s,'#f5f3ee','#e6e2da');
      shelf(s,-1.05,1.45,3);shelf(s,.7,1.45,3);
      const c=counter(plan,s);
      const display=addPooledBox(c,1.13,.25,.42,steel(),0,1.075,-.03);display.name='deli-display';
      for(let i=0;i<4;i++){
        const tray=addPooledBox(c,.24,.018,.23,white(),-.42+i*.28,1.21,-.03);
        tray.name='deli-tray';
        for(let k=0;k<4;k++){
          const slice=addPooledSphere(c,.065,10,8,m('#d4ae86'),-.44+i*.28+k*.012,1.23+k*.008,-.03);
          slice.scale.set(.083,.013,.075);slice.name='sliced-turkey';
        }
      }
      addPooledBox(c,.28,.04,.19,steel(),-.35,.967,.16).name='deli-scale';
      addPooledBox(c,.21,.08,.03,dark(),-.35,1.02,.08);
      break;
    }
    case 'checkout': {
      room(s,'#f5f3ee','#e6e2da');
      for(const x of [-1.35,0,1.35]){
        shelf(s,x,1.2,4);
        for(let row=0;row<4;row++)for(let k=0;k<5;k++)addPooledBox(s,.15,.18,.12,[white(),gold(),green(),blue()][(k+row)%4],x-.42+k*.21,.49+row*.47,-1.38);
      }
      const c=counter(plan,s);
      addPooledBox(c,1.06,.025,.35,dark(),0,.959,0).name='checkout-belt';
      cup(c,-.15,.975,-.02,'#d4ae86','tahini-jar');
      addPooledBox(c,.22,.06,.16,white(),.06,1.004,.02).name='wrapped-turkey';
      const bag=addPooledBox(c,.21,.25,.17,green(),.43,1.095,-.02);bag.name='reusable-bag';
      for(const x of [.36,.50])addPooledBox(c,.024,.12,.027,green(),x,1.27,-.02);
      addPooledBox(c,.2,.065,.14,steel(),-.42,1.005,0).name='scanner';
      terminal(c,-.42,.95,.18);paper(c,.26,.95,.18);
      break;
    }
    case 'fitting-room': case 'shoe-store': case 'clothing-return': {
      room(s,'#f6efe4','#d8c8b4');
      if(set==='shoe-store'){
        for(const x of [-1.28,0,1.28]){
          shelf(s,x,1.08,4);
          for(let r=0;r<4;r++)for(let i=0;i<3;i++)displayShoe(s,x-.32+i*.32,.41+r*.47,-1.34,['#558158','#5c829e','#323b45'][i]);
        }
        addPooledBox(s,.68,.09,.32,wood(),-.9,.46,-.66).name='shoe-fitting-bench';
        for(const x of [-1.15,-.65])addPooledBox(s,.035,.45,.03,steel(),x,.225,-.66);
        rack(s,1.35,-.82);
      } else {
        rack(s,-1.18,-1.28);
        const curtain=addPooledBox(s,.78,1.86,.06,blue(),1.14,1.02,-1.58);curtain.name='fitting-room-curtain';
        for(let i=0;i<7;i++)addPooledBox(s,.035,1.82,.07,m('#4d7ea8'),.80+i*.11,1.02,-1.54);
        addPooledBox(s,.43,1.4,.04,steel(),.35,1.16,-1.55).name='fitting-room-mirror';
        if(set==='clothing-return'){
          const c=counter(plan,s);
          addPooledBox(c,.27,.055,.21,blue(),.16,.979,.02).name='folded-return-sweater';
          addPooledBox(c,.08,.003,.04,white(),.19,1.01,.04).name='sweater-tag';
          terminal(c,-.33,.95,.06);paper(c,.37,.95,.13);
        }
      }
      break;
    }
    case 'parcel-counter': {
      room(s,'#f5f3ee','#e6e2da');
      for(const x of [-1.16,.08,1.32]){
        shelf(s,x,1.1,3);
        for(let i=0;i<3;i++)parcel(s,x-.30+i*.30,.43+(i%2)*.71,-1.38,.23,.18,.19,true);
      }
      const c=counter(plan,s);parcel(c,.18,.95,0,.30,.22,.22,true);parcel(c,-.18,.95,.05,.23,.16,.19,false);
      phone(c,-.38,.95,.12);
      addPooledBox(c,.16,.10,.14,dark(),-.37,1.04,-.1).name='parcel-scanner';
      paper(c,.40,.95,.17);
      break;
    }
    case 'hair-salon': {
      room(s,'#e6ecf2','#d6c6b2');
      for(const x of [-1.22,1.22]){
        addPooledBox(s,.81,1.15,.055,dark(),x,1.50,-1.73);
        addPooledBox(s,.73,1.07,.06,steel(),x,1.50,-1.72).name='salon-mirror';
        addPooledBox(s,.91,.06,.26,white(),x,.87,-1.60);
        for(let i=0;i<3;i++)addPooledCyl(s,.033,.029,.15,14,[blue(),green(),white()][i],x-.23+i*.22,.98,-1.57);
        addPooledBox(s,.14,.035,.04,dark(),x+.29,.93,-1.52).name='hair-clipper';
      }
      salonChair(s,plan);
      addPooledBox(s,.42,.04,.30,steel(),-.9,.81,-.40).name='stylist-tool-tray';
      for(const x of [-1.07,-.72])addPooledBox(s,.028,.80,.028,steel(),x,.4,-.40);
      phone(s,-.88,.836,-.38);
      break;
    }
    case 'market-stall': {
      room(s,'#dceaf5','#d8c8b4');
      for(const x of [-1.2,1.2])addPooledBox(s,.065,2.15,.065,wood(),x,1.075,-1.38);
      addPooledBox(s,2.55,.065,.9,green(),0,2.13,-1.15).name='market-canopy';
      for(let i=0;i<8;i++)if(i%2===0)addPooledBox(s,.32,.01,.91,white(),-1.12+i*.32,2.168,-1.15);
      shelf(s,0,1.7,3);
      for(let i=0;i<7;i++){
        const x=-.66+i*.22;
        addPooledCyl(s,.055,.045,.10,14,[white(),green(),blue()][i%3],x,1.14,-1.32).name='handmade-mug';
        addPooledBox(s,.045,.055,.026,[white(),green(),blue()][i%3],x+.062,1.15,-1.32);
      }
      const c=counter(plan,s);addPooledCyl(c,.061,.048,.115,14,blue(),.18,1.01,0).name='selected-handmade-mug';
      terminal(c,-.29,.95,.11);phone(c,.40,.95,.08);paper(c,.38,.95,-.10);
      break;
    }
    case 'bank': case 'leasing': {
      room(s,'#f3f5f8','#d6c6b2');
      addPooledBox(s,1.6,1.12,.07,steel(),-.94,1.55,-1.72);
      addPooledBox(s,1.51,1.03,.065,blue(),-.94,1.55,-1.71);
      shelf(s,1.28,.82,3);
      for(let i=0;i<5;i++)addPooledBox(s,.10,.32,.16,[blue(),white(),green()][i%3],.98+i*.15,1.31,-1.43);
      paper(s,.04,.72,.15,set==='bank'?'checking-account-form':'lease-application');
      paper(s,-.14,.722,-.10,set==='bank'?'card-disclosure':'lease-documents');
      if(set==='bank')addPooledBox(s,.085,.004,.054,blue(),.20,.722,.08).name='starter-card';
      else {
        addPooledBox(s,.12,.012,.03,steel(),.20,.725,.08).name='apartment-key';
        addPooledBox(s,.04,.012,.055,steel(),.25,.725,.08);
      }
      break;
    }

    case 'move-in': {
      room(s,'#f6efe4','#d8c8b4');
      addPooledBox(s,1.13,.46,.48,blue(),-.55,.32,-1.24);
      addPooledBox(s,1.16,.45,.13,blue(),-.55,.68,-1.44).name='couch';
      for(const x of [-1.08,-.02])addPooledBox(s,.15,.34,.48,blue(),x,.49,-1.24);
      if(plan.sceneId==='l57-conv-2'){
        // Place equipment in the clear space between the speakers, not behind
        // Raju's legs. The network jack remains on the wall.
        addPooledBox(s,.095,.095,.015,white(),.22,.30,-1.755).name='wall-network-jack';
        addPooledBox(s,.037,.024,.019,dark(),.22,.30,-1.744);
        addPooledBox(s,.47,.045,.34,wood(),.04,.69,-.68);
        for(const x of [-.16,.24])for(const z of [-.80,-.57])addPooledBox(s,.035,.67,.035,wood(),x,.335,z);
        addPooledBox(s,.24,.067,.17,dark(),.02,.748,-.68).name='modem';
        addPooledBox(s,.23,.044,.16,white(),.02,.806,-.68).name='wifi-router';
        for(const x of [-.06,.10])addPooledBox(s,.012,.22,.012,dark(),x,.93,-.74);
        const cable=new THREE.Group();cable.name='router-cable';cable.visible=false;
        addPooledBox(cable,.017,.41,.017,dark(),.14,.48,-.81);
        addPooledBox(cable,.017,.017,.70,dark(),.14,.30,-1.19);
        addPooledBox(cable,.10,.017,.017,dark(),.18,.30,-1.55);
        s.add(cable);
      }else{
        // This is Wei's move-in thank-you scene, not a router installation.
        addPooledBox(s,.73,.045,.42,wood(),.66,.42,-1.16).name='coffee-table';
        for(const x of [.34,.98])for(const z of [-1.31,-1.01])addPooledBox(s,.035,.40,.035,wood(),x,.20,z);
      }
      for(const x of [-1.3,1.3])parcel(s,x,0,-.68,.36,.34,.36,true);
      parcel(s,1.30,.34,-.68,.30,.25,.29,false);
      break;
    }
    case 'maintenance-kitchen': {
      room(s,'#f6efe4','#d8c8b4');kitchen(s,plan.storyProps.activeLeak);
      break;
    }
    case 'building-lobby': {
      room(s,'#f5f3ee','#e6e2da');
      addPooledBox(s,1.4,2.1,.08,steel(),1.10,1.05,-1.64).name='elevator-bank';
      addPooledBox(s,.018,2.07,.09,dark(),1.10,1.05,-1.59);
      addPooledBox(s,.32,.18,.035,blue(),1.10,2.22,-1.58);
      numberLabel(s,'3',1.10,2.22,-1.553,.12);
      const c=counter(plan,s);addPooledBox(c,.27,.15,.04,dark(),-.28,1.07,-.10);
      paper(c,.20,.95,.04,'building-directory');
      break;
    }
    case 'subway-platform': {
      room(s,'#e6ecf2','#e6e2da');
      addPooledBox(s,26,.02,.20,gold(),0,.014,-.90).name='platform-safety-strip';
      addPooledBox(s,26,.24,.70,dark(),0,.12,-1.30).name='track-bed';
      addPooledBox(s,8.5,1.92,.45,steel(),0,1.28,-1.70).name='subway-train';
      for(let i=0;i<9;i++){
        const x=(i-4)*.82;
        addPooledBox(s,.59,.66,.03,blue(),x,1.56,-1.457);
        if(i%3===0){addPooledBox(s,.67,1.73,.04,steel(),x,1.26,-1.442);addPooledBox(s,.018,1.72,.045,dark(),x,1.26,-1.418);addPooledBox(s,.30,.60,.052,blue(),x,1.62,-1.41);}
      }
      addPooledBox(s,.90,.22,.10,dark(),0,2.49,-1.18).name='platform-announcement-display';
      addPooledBox(s,.67,.035,.11,white(),0,2.51,-1.17);
      addPooledBox(s,.15,.11,.12,dark(),-1.42,2.17,-1.44).name='platform-speaker';
      break;
    }
    case 'car-pickup': {
      room(s,'#e6ecf2','#e6e2da');carExterior(s);
      luggage(s,1.18,-.30,.47,'#323b45','traveler-suitcase');
      break;
    }
    case 'car-ride': {
      room(s,'#e6ecf2','#e6e2da');
      // A side cutaway: front driver and rear rider face the direction of travel.
      const outside=new THREE.Group();outside.name='moving-roadside';
      for(let i=0;i<7;i++){
        const x=(i-3)*1.55,group=new THREE.Group();group.position.x=x;
        addPooledBox(group,.78,1.05,.18,[wood(),steel(),white()][i%3],0,.91,-1.65);
        addPooledBox(group,.53,.40,.19,blue(),0,1.15,-1.64);
        addPooledBox(group,.05,.69,.05,wood(),.57,.58,-1.49);
        const leaves=addPooledSphere(group,.22,10,8,green(),.57,1.07,-1.49);leaves.scale.set(.23,.35,.22);
        outside.add(group);
      }
      s.add(outside);
      if(plan.sceneId==='l110-conv-1'){
        outside.name='front-car-roadside';
        outside.position.z=-.10;
        const seats=[...plan.leftSlots,...plan.rightSlots];
        for(const slot of seats)seat(s,slot.x,slot.z,'#323b45',.39,0);
        addPooledBox(s,2.1,.12,1.35,steel(),0,.07,0).name='front-row-floor';
        // Rear window and roof/pillars create a front-facing interior cutaway.
        addPooledBox(s,2.2,.13,1.08,steel(),0,1.74,-.29).name='cabin-roof';
        addPooledBox(s,2.14,.12,.09,dark(),0,1.59,-.76);
        addPooledBox(s,2.14,.30,.12,dark(),0,.81,-.76);
        for(const x of [-1.03,1.03]){
          addPooledBox(s,.10,1.0,.10,steel(),x,1.24,-.69);
          addPooledBox(s,.13,.51,1.0,dark(),x,.42,-.05).name='interior-door';
        }
        addPooledBox(s,.13,.40,.60,dark(),0,.22,.20).name='center-console';
        // Phone belongs to Asha, in the front passenger seat.
        phone(s,-.17,.428,.17);
        addPooledBox(s,1.96,.18,.30,dark(),0,.65,.69).name='dashboard';
        const wheel=new THREE.Group();wheel.name='steering-wheel';
        wheel.position.set(.49,.91,.36);s.add(wheel);
        buildSteeringWheel(wheel,0);
        break;
      }
      addPooledBox(s,3.05,.17,1.03,white(),0,.13,-.07).name='sedan-floor-cutaway';
      addPooledBox(s,3.07,.14,.08,steel(),0,.25,.42);
      addPooledBox(s,3.68,.14,.78,steel(),-.04,.10,-.05).name='car-chassis';
      for(const x of [-1.38,1.39]){
        const wheel=addPooledCyl(s,.23,.23,.14,14,dark(),x,.235,.45);wheel.rotation.x=Math.PI/2;
        const hub=addPooledCyl(s,.103,.103,.15,14,steel(),x,.235,.46);hub.rotation.x=Math.PI/2;
      }
      const hood=addPooledBox(s,.65,.16,.80,steel(),-1.72,.50,-.06);hood.rotation.z=.08;hood.name='car-hood';
      addPooledBox(s,.37,.22,.80,steel(),1.64,.44,-.06).name='rear-trunk-body';
      const windshield=addPooledBox(s,.045,.73,.58,blue(),-1.34,1.28,-.22);windshield.rotation.z=-.44;windshield.name='windshield';
      addPooledBox(s,3.0,.05,.60,white(),0,1.70,-.29);
      for(const x of [-1.40,.03,1.40])addPooledBox(s,.05,1.24,.09,white(),x,1.05,-.55);
      for(const slot of [...plan.leftSlots,...plan.rightSlots])seat(s,slot.x,slot.z,'#323b45',.38,slot.rotY);
      addPooledBox(s,.37,.45,.60,dark(),-1.35,.65,-.08).name='dashboard';
      const wheel=new THREE.Group();wheel.position.set(-1.03,.91,.11);
      s.add(wheel);wheel.name='steering-wheel';
      buildSteeringWheel(wheel,-1.20);
      addPooledBox(s,.085,.135,.018,blue(),-1.28,1.0,.18).name='gps-screen';
      break;
    }
    case 'gas-station': {
      room(s,'#f5f3ee','#e6e2da');
      addPooledBox(s,1.34,1.23,.07,steel(),1.15,1.50,-1.69);
      addPooledBox(s,1.26,1.15,.08,blue(),1.15,1.50,-1.68);
      addPooledBox(s,.45,1.16,.26,white(),1.18,.93,-1.45).name='fuel-pump-four';
      addPooledBox(s,.35,.25,.28,dark(),1.18,1.18,-1.44);
      numberLabel(s,'4',1.18,1.18,-1.285,.14);
      const c=counter(plan,s);terminal(c,-.26,.95,.12);paper(c,.27,.95,.06,'prepay-receipt');
      break;
    }
    case 'airport-checkin': case 'airport-gate': case 'border-booth': case 'rental-counter': case 'hotel-desk': case 'baggage-desk': {
      room(s,set==='hotel-desk'?'#f6efe4':'#f3f5f8','#e6e2da');
      const c=counter(plan,s);
      const screen=addPooledBox(c,.30,.20,.03,dark(),-.27,1.09,-.07);screen.name='staff-terminal';
      paper(c,.22,.95,.10,set==='airport-checkin'?'boarding-pass':set==='airport-gate'?'meal-voucher':set==='baggage-desk'?'bag-claim-tag':'reservation-paper');
      if(set==='airport-checkin'||set==='airport-gate'||set==='baggage-desk'){
        addPooledBox(s,1.15,.33,.07,dark(),-.98,1.99,-1.67).name='flight-information-board';
        for(let i=0;i<3;i++)addPooledBox(s,.88,.032,.08,white(),-.98,1.90+i*.08,-1.66);
        if(set==='airport-checkin'){
          addPooledBox(s,.65,.15,.50,steel(),1.2,.075,-.22).name='luggage-scale';
          luggage(s,1.20,-.22,.60,'#5c829e','checked-suitcase');
          addPooledBox(s,.23,.34,.18,green(),.95,.19,.28).name='personal-backpack';
        }else if(set==='airport-gate'){
          addPooledBox(s,1.55,1.26,.065,blue(),1.12,1.40,-1.67);
          for(let i=0;i<3;i++)seat(s,.67+i*.45,-1.1,'#5c829e');
        }else{
          // Missing navy case is deliberately NOT placed in view.
          addPooledBox(s,1.6,.12,.62,dark(),1.15,.62,-1.25).name='baggage-carousel';
          addPooledBox(s,1.5,.56,.54,steel(),1.15,.28,-1.25);
          addPooledBox(s,.28,.23,.04,dark(),1.22,1.82,-1.65);numberLabel(s,'3',1.22,1.82,-1.62,.14);
        }
      }else if(set==='border-booth'){
        addPooledBox(s,.62,1.28,.09,steel(),-.96,1.07,-1.38).name='border-control-booth';
        addPooledBox(c,.095,.012,.13,blue(),.18,.96,.10).name='passport';
        addPooledBox(c,.15,.07,.12,steel(),-.34,.98,.14).name='passport-scanner';
        luggage(s,1.22,-.18,.47,'#323b45','carry-on');
      }else if(set==='rental-counter'){
        addPooledBox(c,.095,.018,.032,dark(),.10,.96,.13).name='rental-car-key';
        terminal(c,.39,.95,.10);luggage(s,1.16,-.16);
      }else{
        shelf(s,-1.28,.90,3);
        luggage(s,.97,-.49,.51,'#5c829e','guest-luggage-one');
        luggage(s,1.46,-.57,.63,'#323b45','guest-luggage-two');
        terminal(c,.36,.95,.13);
      }
      break;
    }
    case 'plane-row': {
      room(s,'#f3f5f8','#e6ecf2');
      for(const x of [-1.34,-.40,.55,1.5]){
        const frame=addPooledSphere(s,.24,10,8,steel(),x,1.38,-1.62);frame.scale.set(.20,.33,.055);
        const win=addPooledSphere(s,.20,10,8,blue(),x,1.38,-1.568);win.scale.set(.15,.26,.04);win.name='aircraft-window';
      }
      for(const slot of [...plan.leftSlots,...plan.rightSlots])seat(s,slot.x,slot.z,'#5c829e',.39,slot.rotY);
      seat(s,-1.54,-.06,'#5c829e',.39,0);
      // The cutaway needs a visible cabin floor and overhead structure,
      // not isolated chairs and windows suspended in an empty room.
      addPooledBox(s,4.12,.038,2.5,steel(),-.15,.001,-.25).name='aircraft-cabin-floor';
      addPooledBox(s,3.15,.027,2.38,m('#e6e2da'),-.46,.028,-.25);
      for(const z of [-.24,.22])addPooledBox(s,2.97,.022,.045,dark(),-.48,.043,z).name='seat-mounting-rail';
      addPooledBox(s,3.62,.10,.42,white(),-.20,2.27,-1.22).name='cabin-ceiling';
      addPooledBox(s,2.68,.37,.45,white(),-.37,1.99,-.88).name='overhead-bin';
      addPooledBox(s,1.33,.25,.025,dark(),-.37,1.98,-.636).name='open-overhead-compartment';
      addPooledBox(s,.36,.19,.25,green(),-.39,1.98,-.65).name='backpack-in-bin';
      addPooledBox(s,.40,.016,1.2,steel(),1.3,.01,0).name='airplane-aisle';
      break;
    }
    case 'pharmacy': {
      room(s,'#f3f5f8','#e6ecf2');
      for(const x of [-1.28,0,1.28]){
        shelf(s,x,1.10,4);
        for(let row=0;row<4;row++)for(let i=0;i<5;i++){
          addPooledBox(s,.15,.16,.095,[white(),blue(),green()][(i+row)%3],x-.39+i*.19,.47+row*.47,-1.37).name='medicine-box';
        }
      }
      const c=counter(plan,s);
      addPooledBox(c,.13,.08,.04,white(),.23,.99,.10).name='medication-carton';
      addPooledBox(c,.16,.07,.13,dark(),-.31,.99,.09).name='id-scanner';
      terminal(c,.41,.95,.1);paper(c,.07,.95,-.10);
      break;
    }
    case 'exam-room': {
      room(s,'#e6ecf2','#f5f3ee');
      const slot=plan.deskOwnerSide==='right'?plan.rightSlots[0]:plan.leftSlots[0];
      const bed=new THREE.Group();bed.position.set(slot.x,0,slot.z);bed.rotation.y=slot.rotY;
      addPooledBox(bed,.62,.10,.69,steel(),0,.31,-.04);
      addPooledBox(bed,.62,.10,.70,white(),0,.42,-.04).name='exam-table';
      addPooledBox(bed,.62,.43,.10,white(),0,.66,-.34);
      for(const x of [-.23,.23])addPooledBox(bed,.045,.29,.045,steel(),x,.15,-.08);
      s.add(bed);
      addPooledBox(s,.64,.52,.30,white(),-1.36,.56,-1.32);
      addPooledBox(s,.32,.23,.04,dark(),-1.36,1.32,-1.63).name='vitals-monitor';
      addPooledBox(s,.22,.13,.045,blue(),-1.36,1.32,-1.61);
      addPooledBox(s,.03,.03,.03,steel(),-1.36,1.16,-1.58);
      addPooledBox(s,.59,.66,.04,steel(),1.24,1.60,-1.61).name='xray-viewer';
      if(plan.sceneId==='l70-conv-2'){
        addPooledBox(s,.49,.55,.045,dark(),1.24,1.60,-1.58).name='ankle-film';
        // The radiograph appears only after the X-ray, never in the intake.
        for(const x of [1.19,1.29])addPooledBox(s,.055,.25,.049,white(),x,1.69,-1.551);
        for(let i=0;i<3;i++){const bone=addPooledSphere(s,.044,10,8,white(),1.17+i*.07,1.45,-1.55);bone.scale.set(.055,.055,.023);}
      }else{
        addPooledBox(s,.49,.55,.045,white(),1.24,1.60,-1.58).name='empty-xray-viewer';
      }
      // Exam-room storage and a privacy curtain reinforce the actual clinical context.
      for(let i=0;i<7;i++)addPooledBox(s,.075,1.94,.08,blue(),-1.66+i*.08,1.12,-1.67);
      addPooledBox(s,.64,.04,.08,steel(),-1.42,2.13,-1.68);
      addPooledBox(s,.54,.03,.035,steel(),-1.36,.84,-1.12);
      break;
    }

    case 'clinic-reception': {
      room(s,'#e6ecf2','#f5f3ee');
      const c=counter(plan,s);
      addPooledBox(c,.26,.17,.04,dark(),-.31,1.08,-.05).name='check-in-computer';
      addPooledBox(c,.16,.05,.12,steel(),.31,.98,.10).name='insurance-card-reader';
      paper(c,.12,.95,.10,'urgent-care-intake-form');
      for(const x of [.82,1.42])seat(s,x,-1.05,'#5c829e');
      addPooledBox(s,.78,1.92,.065,wood(),-1.28,1.01,-1.68).name='exam-room-door';
      addPooledBox(s,.35,.20,.027,white(),-1.28,1.70,-1.63);
      break;
    }
    case 'document-desk': {
      room(s,'#f3f5f8','#e6e2da');
      const c=counter(plan,s);
      addPooledBox(c,.29,.19,.035,dark(),-.35,1.08,-.05).name='document-terminal';
      addPooledBox(c,.29,.020,.23,blue(),.14,.963,.03).name='document-folder';
      paper(c,.10,.978,.02,'printed-residency-documents');
      paper(c,.20,.98,-.08,'identity-form');
      addPooledBox(c,.095,.008,.13,green(),.34,.957,.12).name='passport';
      if(plan.storyProps.dmvWindowFour){
        addPooledBox(s,.35,.24,.06,dark(),1.0,2.03,-1.58);
        numberLabel(s,'4',1.0,2.03,-1.54,.15);
      }
      shelf(s,-1.28,.80,3);
      for(let i=0;i<5;i++)addPooledBox(s,.11,.26,.14,[white(),blue(),green()][i%3],-1.59+i*.14,1.22,-1.34);
      break;
    }
    case 'lecture-hall': {
      room(s,'#f6efe4','#d8c8b4');
      addPooledBox(s,2.45,1.05,.06,dark(),0,1.72,-1.72).name='lecture-board';
      addPooledBox(s,2.38,.99,.07,white(),0,1.72,-1.68);
      for(let i=0;i<4;i++)addPooledBox(s,1.45-i*.17,.023,.008,blue(),-.28,1.98-i*.14,-1.638,false,false);
      // Podium and lecture seating, with aisle space for the conversation.
      addPooledBox(s,.45,.96,.34,wood(),-1.32,.48,-.63).name='lecture-podium';
      addPooledBox(s,.49,.045,.39,white(),-1.32,.98,-.63);
      for(const x of [.88,1.43])seat(s,x,-1.05,'#5c829e');
      if(plan.storyProps.examSubmission){
        const c=counter(plan,s);
        for(let i=0;i<4;i++){
          addPooledBox(c,.16,.012,.22,blue(),-.30,.96+i*.012,.02).name='blue-book';
          paper(c,.29,.95+i*.003,-.02,'scantron');
        }
        addPooledBox(c,.21,.22,.21,dark(),.05,1.06,-.13).name='cheat-sheet-bin';
      }
      break;
    }
    case 'seminar-room': case 'library-table': case 'faculty-office': case 'interview-room': {
      room(s,'#f3f5f8','#d6c6b2');
      if(set==='seminar-room'){
        addPooledBox(s,2.2,1.02,.055,white(),0,1.70,-1.73).name='seminar-whiteboard';
        for(let i=0;i<4;i++)addPooledBox(s,.65,.024,.01,blue(),-.47+i*.23,1.94-i*.13,-1.698);
      }else{
        shelf(s,-1.26,.94,4);
        for(let row=0;row<4;row++)for(let i=0;i<5;i++)addPooledBox(s,.10,.24,.14,[blue(),green(),white(),wood()][(row+i)%4],-1.62+i*.17,.50+row*.47,-1.34).name='book';
        if(set==='faculty-office')addPooledBox(s,.64,1.90,.065,wood(),1.28,1.01,-1.65).name='office-door';
        else if(set==='interview-room'){
          addPooledBox(s,.34,.22,.045,dark(),1.21,1.73,-1.60);numberLabel(s,'2',1.21,1.73,-1.57,.15);
        }
      }
      // The shared seating/table builder supplies the furniture; these are
      // actual study/work objects on that desk, not decorative text.
      if(plan.blocking==='seated-table'){
        paper(s,-.12,.72,.13,set==='library-table'?'research-draft':set==='interview-room'?'resume':'course-paper');
        paper(s,.15,.723,-.08,set==='seminar-room'?'case-study':'rubric');
        if(set==='library-table'){
          const laptop=new THREE.Group();laptop.position.set(.10,.715,.01);laptop.rotation.y=.55;
          addPooledBox(laptop,.26,.012,.18,steel(),0,.006,0);
          const lid=addPooledBox(laptop,.26,.17,.014,dark(),0,.084,-.085);lid.rotation.x=-.17;
          const display=addPooledBox(laptop,.23,.14,.015,blue(),0,.085,-.073);display.rotation.x=-.17;display.name='shared-document-screen';
          s.add(laptop);
        }
      }
      break;
    }
    case 'parking-lot': {
      room(s,'#493d36','#e6e2da');
      carExterior(s);
      // Separate second car; stop positions, no crash animation.
      const other=new THREE.Group();other.name='second-car';other.position.set(-1.7,0,-1.15);
      addPooledBox(other,1.4,.33,.57,blue(),0,.39,0);
      addPooledBox(other,.72,.30,.49,steel(),.08,.69,0);
      for(const x of [-.47,.47])addPooledCyl(other,.18,.18,.12,14,dark(),x,.18,.31).rotation.x=Math.PI/2;
      s.add(other);
      for(const x of [-1.6,1.6])addPooledBox(s,.045,.008,3.1,white(),x,.006,.12);
      break;
    }

    case 'standup-board': {
      room(s,'#f3f5f8','#d6c6b2');
      addPooledBox(s,2.08,1.05,.065,steel(),0,1.68,-1.70);
      addPooledBox(s,2.00,.97,.07,white(),0,1.68,-1.66).name='team-task-board';
      for(const x of [-.34,.34])addPooledBox(s,.016,.82,.01,steel(),x,1.67,-1.618);
      for(let col=0;col<3;col++)for(let row=0;row<3;row++){
        if((row+col)%4===3)continue;
        const note=addPooledBox(s,.24,.14,.013,[blue(),gold(),green()][(row+col)%3],-.67+col*.67,1.88-row*.24,-1.612);
        note.name='task-card';
      }
      break;
    }
    case 'presentation-room': {
      room(s,'#f3f5f8','#d6c6b2');
      const screen=addPooledBox(s,2.38,1.08,.064,dark(),0,1.94,-1.70);screen.name='presentation-screen';
      addPooledBox(s,2.27,.97,.068,white(),0,1.94,-1.66);
      const chart=new THREE.Group();chart.position.set(0,1.94,-1.612);chart.name='illustrative-q2-chart';
      addPooledBox(chart,1.63,.02,.01,steel(),0,-.37,0,false,false);
      addPooledBox(chart,.02,.76,.01,steel(),-.80,.01,0,false,false);
      // Only a relative spike is asserted in the script; no numerical values invented.
      const values=[.28,.66,.35];
      for(let i=0;i<3;i++){
        const h=values[i];addPooledBox(chart,.27,h,.016,i===1?green():blue(),-.51+i*.52,-.36+h*.5,.013,false,false).name=i===1?'may-spike':'relative-bar';
      }
      s.add(chart);
      const slot=plan.rightSlots[0];seat(s,slot.x,slot.z,'#5c829e',.40,slot.rotY);
      // Conference table edge beside the listener; clear of the actor's leg volume.
      const desk=new THREE.Group();desk.position.set(1.19,0,.18);
      addPooledBox(desk,.56,.05,.57,wood(),0,.72,0).name='conference-table';
      for(const x of [-.23,.23])addPooledBox(desk,.044,.70,.044,steel(),x,.35,-.20);
      paper(desk,0,.746,.04,'presentation-notes');s.add(desk);
      break;
    }
    case 'cafe-pickup': {
      room(s,'#f6efe4','#d8c8b4');
      shelf(s,-1.21,1.1,3);shelf(s,1.21,1.1,3);
      for(const x of [-1.21,1.21])for(let i=0;i<4;i++)cup(s,x-.35+i*.22,1.12,-1.37,'#f5f0e7','takeaway-cup');
      const c=counter(plan,s);terminal(c,.31,.95,.11);
      const food=new THREE.Group();food.name='delivered-panini';food.position.set(-.14,.95,.11);food.visible=false;
      addPooledBox(food,.34,.018,.24,white(),0,.01,0).name='panini-tray';
      const loaf=(y:number)=>{const bread=addPooledSphere(food,.1,10,8,gold(),0,y,0);bread.scale.set(.13,.035,.087);};
      loaf(.04);addPooledBox(food,.21,.015,.12,green(),0,.066,0);loaf(.09);
      for(let i=0;i<3;i++)addPooledBox(food,.015,.008,.13,wood(),-.055+i*.055,.118,0);
      c.add(food);
      break;
    }

    case 'restaurant-street': case 'changing-street': case 'bookstore-street': {
      room(s,'#dceaf5','#e6e2da');
      const building=(x:number,w:number,h:number,color:string)=>{
        addPooledBox(s,w,h,.25,m(color),x,h*.5,-1.60);
        for(let row=0;row<Math.floor(h/.62);row++)for(let col=0;col<2;col++)
          addPooledBox(s,w*.30,.36,.035,blue(),x+(col-.5)*w*.42,.34+row*.62,-1.46);
      };
      if(set==='changing-street'){
        building(-1.15,1.42,2.70,'#cfd6df');building(1.12,1.55,3.1,'#e6ecf2');
        addPooledBox(s,1.40,.34,.04,wood(),1.12,.71,-1.42).name='closed-shop-shutter';
        for(let i=0;i<5;i++)addPooledBox(s,1.33,.015,.012,dark(),1.12,.58+i*.056,-1.39);
        addPooledBox(s,1.45,.19,.045,steel(),1.12,1.07,-1.43).name='closed-storefront';
      }else{
        building(0,3.7,2.30,'#f6efe4');
        addPooledBox(s,2.34,1.10,.07,dark(),.27,1.10,-1.40);
        addPooledBox(s,2.24,1.0,.075,blue(),.27,1.10,-1.36).name=set==='bookstore-street'?'bookshop-window':'restaurant-window';
        addPooledBox(s,2.62,.10,.40,green(),.27,1.84,-1.19);
        if(set==='bookstore-street'){
          for(let row=0;row<2;row++){
            addPooledBox(s,1.84,.04,.19,wood(),.27,.76+row*.43,-1.22);
            for(let i=0;i<9;i++)addPooledBox(s,.13,.25,.14,[blue(),green(),white(),wood()][i%4],-.49+i*.19,.90+row*.43,-1.22).name='display-book';
          }
        }else{
          addPooledBox(s,.34,.64,.05,wood(),-1.22,.35,-.65).name='restaurant-menu-stand';
          for(const x of [-1.35,-.70])addPooledCyl(s,.04,.06,.78,14,steel(),x,.39,-.38);
          addPooledBox(s,.65,.055,.03,blue(),-1.025,.65,-.38).name='queue-divider';
        }
      }
      break;
    }
    case 'compost-kitchen': {
      room(s,'#f6efe4','#d8c8b4');kitchen(s,false);
      addPooledBox(s,.24,.25,.23,green(),.18,1.03,-1.14).name='green-compost-bin';
      const lid=addPooledBox(s,.26,.035,.25,green(),.18,1.17,-1.14);lid.rotation.x=-.13;
      const plate=addPooledCyl(s,.11,.10,.018,14,white(),.92,.94,-1.19);plate.name='food-scrap-plate';
      for(let i=0;i<5;i++){const scrap=addPooledBox(s,.04,.022,.05,[green(),gold()][i%2],.86+(i%3)*.05,.97,-1.22+Math.floor(i/3)*.05);scrap.rotation.y=i*.61;}
      break;
    }
    case 'phone-cafe': case 'photo-patio': case 'phone-lounge': {
      const lounge=set==='phone-lounge';
      const patio=set==='photo-patio';
      room(s,patio?'#dceaf5':'#f6efe4','#d8c8b4');
      if(patio){
        for(let i=0;i<8;i++)addPooledBox(s,.035,1.0,.035,wood(),-1.75+i*.50,.50,-1.54);
        addPooledBox(s,3.8,.055,.055,wood(),0,1.02,-1.54);
        for(const x of [-1.35,1.35]){
          addPooledCyl(s,.18,.12,.30,14,wood(),x,.15,-1.20);
          const leaves=addPooledSphere(s,.25,10,8,green(),x,.55,-1.20);leaves.scale.set(.23,.36,.23);
        }
      }else{
        addPooledBox(s,1.45,1.08,.06,steel(),.96,1.50,-1.69);
        addPooledBox(s,1.37,1.0,.065,blue(),.96,1.50,-1.68);
        if(lounge){addPooledBox(s,1.03,.56,.07,dark(),-1.12,1.46,-1.64).name='living-room-tv';}
        else shelf(s,-1.20,.86,3);
      }
      const ownerRight=plan.sceneId==='l113-conv-2';
      phone(s,ownerRight?.16:-.16,lounge?.407:.718,.13);
      break;
    }

    case 'matcha-counter': case 'sandwich-tip-counter': {
      room(s,'#f6efe4','#d8c8b4');
      for(const x of [-1.18,1.18]){
        shelf(s,x,1.05,3);
        for(let i=0;i<4;i++)cup(s,x-.32+i*.21,1.12,-1.35,'#f5f0e7','takeaway-cup');
      }
      const c=counter(plan,s);
      if(set==='matcha-counter'){
        cup(c,.27,.95,.12,'#558158','iced-matcha');
        for(const [x,z] of [[.25,.11],[.29,.14]])addPooledBox(c,.025,.020,.025,white(),x,1.068,z);
        addPooledCyl(c,.005,.005,.09,8,white(),.29,1.11,.12);
      }else{
        const bread=addPooledSphere(c,.13,10,8,gold(),.21,1.01,.08);bread.scale.set(.16,.048,.084);bread.name='twenty-dollar-sandwich';
        addPooledBox(c,.29,.018,.14,green(),.18,.994,.08);
        const tablet=new THREE.Group();tablet.name='tip-tablet-pivot';tablet.position.set(-.14,.95,.10);tablet.rotation.y=Math.PI;
        addPooledBox(tablet,.18,.025,.14,steel(),0,.014,0);
        addPooledBox(tablet,.035,.16,.035,steel(),0,.10,0);
        const screen=addPooledBox(tablet,.25,.18,.027,dark(),0,.21,0);screen.rotation.x=-.23;
        const screenFace=addPooledBox(tablet,.22,.15,.03,blue(),0,.21,.015);screenFace.rotation.x=-.23;
        for(const x of [-.067,0,.067])addPooledBox(tablet,.055,.035,.035,white(),x,.18,.027,false,false);
        c.add(tablet);
      }
      break;
    }
    case 'grocery-kitchen': case 'moving-kitchen': case 'tea-kitchen': {
      room(s,'#f6efe4','#d8c8b4');kitchen(s,false);
      if(set==='grocery-kitchen'){
        const bag=addPooledBox(s,.32,.40,.24,wood(),-.62,.23,-.55);bag.name='grocery-bag';
        for(const x of [-.73,-.51])addPooledBox(s,.026,.14,.024,white(),x,.48,-.55);
        const packet=addPooledBox(s,.14,.20,.047,blue(),.30,1.04,-1.12);packet.rotation.z=-.15;packet.name='small-chip-packet';
        addPooledBox(s,.105,.075,.053,gold(),.30,1.04,-1.08);
      }else if(set==='moving-kitchen'){
        parcel(s,-1.04,0,-.64,.43,.42,.40,true);parcel(s,-1.04,.42,-.64,.36,.30,.32,false);
        addPooledBox(s,.28,.075,.22,white(),.32,.96,-1.12).name='dinner-takeout-container';
        addPooledBox(s,.29,.022,.23,wood(),.32,1.01,-1.12);
      }
      break;
    }
    case 'backyard-patio': {
      room(s,'#dceaf5','#d8c8b4');
      for(let i=0;i<10;i++)addPooledBox(s,.09,1.03,.07,wood(),-2+i*.44,.515,-1.55);
      addPooledBox(s,4.2,.10,.09,wood(),0,1.03,-1.55);
      for(const x of [-1.40,1.40]){
        addPooledCyl(s,.21,.14,.32,14,wood(),x,.16,-1.10);
        const plant=addPooledSphere(s,.23,10,8,green(),x,.58,-1.10);plant.scale.set(.29,.40,.24);
      }
      break;
    }
    case 'secondhand-living-room': case 'packed-trip-room': {
      room(s,'#f6efe4','#d8c8b4');
      shelf(s,1.21,.98,3);
      if(set==='secondhand-living-room'){
        const table=addPooledBox(s,.75,.055,.42,wood(),-.98,.43,-.63);table.name='secondhand-coffee-table';
        for(const x of [-1.27,-.69])for(const z of [-.78,-.48])addPooledBox(s,.045,.42,.045,steel(),x,.21,z);
        const pasta=new THREE.Group();pasta.name='pasta-maker';pasta.position.set(1.20,1.14,-1.35);
        addPooledBox(pasta,.28,.16,.20,steel(),0,.08,0);
        for(const z of [-.055,.055])addPooledCyl(pasta,.045,.045,.26,14,steel(),0,.17,z).rotation.z=Math.PI/2;
        addPooledBox(pasta,.018,.10,.020,dark(),.16,.20,.035);
        addPooledBox(pasta,.064,.024,.024,wood(),.18,.25,.035);s.add(pasta);
      }else{
        luggage(s,-1.20,-.70,.54,'#5c829e','packed-weekend-bag');
        paper(s,1.11,1.112,-1.31,'folded-paper-map');
        for(let i=0;i<3;i++)addPooledBox(s,.10,.002,.006,blue(),1.11,1.116,-1.36+i*.03,false,false);
      }
      break;
    }
    case 'walking-park': {
      // Front-facing tracking shot: a path and vegetation at its sides.
      // The floor remains under the walkers; scenery recedes at gait speed.
      addPooledPlane(s,26,28,green(),0,-.008,-5,true).rotation.x=-Math.PI/2;
      addPooledPlane(s,2.6,28,m('#d8c8b4'),0,.002,-5,true).rotation.x=-Math.PI/2;
      addPooledPlane(s,26,8,m('#dceaf5'),0,3.5,-12,false);
      const moving=new THREE.Group();moving.name='walking-scenery';
      for(let i=0;i<8;i++){
        const segment=new THREE.Group();segment.position.z=-10+i*1.8;
        for(const side of [-1,1]){
          const x=side*(1.82+(i%3)*.17);
          addPooledBox(segment,.12,1.85,.12,wood(),x,.93,0);
          const crown=addPooledSphere(segment,.43,10,8,green(),x,2.02,0);
          crown.scale.set(.53,.67,.48);
          for(let j=0;j<3;j++){
            const bush=addPooledSphere(segment,.13,10,8,green(),side*(1.47+j*.17),.14,.48+j*.15);
            bush.scale.set(.18,.18,.22);
          }
        }
        if(i===3){
          addPooledBox(segment,.77,.055,.30,wood(),-1.78,.42,0);
          addPooledBox(segment,.77,.22,.055,wood(),-1.78,.64,-.14);
          for(const x of [-2.09,-1.47])addPooledBox(segment,.04,.40,.04,steel(),x,.20,0);
        }
        moving.add(segment);
      }
      s.add(moving);
      break;
    }
    case 'riverfront-park': {
      room(s,'#dceaf5','#e6e2da');
      addPooledBox(s,9,.03,1.05,blue(),0,.014,-1.25).name='river';
      for(let i=0;i<7;i++)addPooledBox(s,.045,.90,.04,steel(),-2+i*.66,.45,-.78);
      addPooledBox(s,4.2,.04,.05,steel(),0,.90,-.78).name='riverfront-railing';
      for(const x of [-1.58,1.58]){
        addPooledBox(s,.09,1.25,.09,wood(),x,.64,-1.38);
        const crown=addPooledSphere(s,.32,10,8,green(),x,1.62,-1.37);crown.scale.set(.40,.52,.31);
      }
      break;
    }
    case 'iced-coffee-table': case 'camera-cafe': {
      room(s,'#f6efe4','#d8c8b4');
      addPooledBox(s,1.61,1.05,.055,steel(),.97,1.48,-1.69);
      addPooledBox(s,1.54,.98,.06,blue(),.97,1.48,-1.68);
      shelf(s,-1.18,.90,3);
      if(set==='iced-coffee-table'){
        cup(s,-.18,.718,.13,'#d4ae86','iced-coffee-left');
        cup(s,.18,.718,-.07,'#d4ae86','iced-coffee-right');
        for(const [x,z] of [[-.18,.13],[.18,-.07]])addPooledCyl(s,.005,.005,.082,8,white(),x+.011,.876,z);
      }else{
        const camera=new THREE.Group();camera.name='vintage-camera';camera.position.set(.15,.718,.05);
        addPooledBox(camera,.18,.11,.072,dark(),0,.055,0);
        addPooledBox(camera,.19,.025,.076,steel(),0,.10,0);
        addPooledCyl(camera,.047,.047,.055,14,dark(),0,.057,.050).rotation.x=Math.PI/2;
        addPooledCyl(camera,.034,.034,.014,14,blue(),0,.057,.082).rotation.x=Math.PI/2;
        addPooledBox(camera,.035,.025,.040,steel(),.05,.122,0);s.add(camera);
      }
      break;
    }
    case 'stapler-breakroom': {
      room(s,'#f3f5f8','#d6c6b2');
      addPooledBox(s,1.8,.86,.44,wood(),0,.43,-1.35);
      addPooledBox(s,1.85,.048,.49,white(),0,.885,-1.35);
      addPooledBox(s,.37,.40,.29,dark(),-.57,1.10,-1.30).name='office-coffee-machine';
      addPooledBox(s,.15,.13,.11,steel(),-.57,.99,-1.11);
      const table=new THREE.Group();table.position.set(.78,0,-.28);
      addPooledBox(table,.44,.035,.33,wood(),0,.86,0);
      for(const x of [-.18,.18])addPooledBox(table,.034,.84,.035,steel(),x,.42,0);
      const stapler=new THREE.Group();stapler.position.set(0,.88,.08);stapler.name='sakura-stapler';
      addPooledBox(stapler,.05,.016,.16,steel(),0,.009,0);
      const handle=addPooledBox(stapler,.053,.036,.15,blue(),0,.035,-.01);handle.rotation.x=.13;
      table.add(stapler);s.add(table);
      break;
    }
    case 'ramen-counter': {
      room(s,'#493d36','#d8c8b4');
      addPooledBox(s,2.65,.065,.56,wood(),0,.71,.32).name='ramen-counter';
      for(const slot of [...plan.leftSlots,...plan.rightSlots])seat(s,slot.x,slot.z,'#323b45',.40,slot.rotY);
      for(const x of [-.42,.42]){
        const bowl=addPooledCyl(s,.13,.075,.095,14,white(),x,.79,.30);bowl.name='ramen-bowl';
        addPooledCyl(s,.115,.115,.014,14,gold(),x,.842,.30);
        for(let i=0;i<4;i++)addPooledBox(s,.014,.008,.065,white(),x-.045+i*.03,.854,.30);
        for(const dx of [-.015,.015])addPooledBox(s,.009,.009,.18,wood(),x+.15+dx,.756,.32);
      }
      break;
    }
    case 'subway-entrance': {
      room(s,'#dceaf5','#e6e2da');
      addPooledBox(s,1.50,1.8,.12,steel(),1.01,.90,-1.55).name='subway-entrance';
      addPooledBox(s,1.28,1.49,.135,dark(),1.01,.77,-1.50);
      for(let i=0;i<5;i++)addPooledBox(s,1.17,.07,.14,steel(),1.01,.13+i*.12,-1.00-i*.08);
      addPooledBox(s,.43,.22,.04,blue(),1.01,1.99,-1.42);
      break;
    }
    case 'precall-office': case 'summit-lobby': {
      room(s,'#f3f5f8','#d6c6b2');
      if(set==='precall-office'){
        addPooledBox(s,1.68,.90,.07,dark(),.83,1.65,-1.66);
        addPooledBox(s,1.59,.82,.075,white(),.83,1.65,-1.62).name='slide-four-review';
        addPooledBox(s,.76,.045,.008,blue(),.66,1.88,-1.579);
        for(let i=0;i<3;i++)addPooledBox(s,1.05-i*.12,.023,.009,steel(),.83,1.71-i*.12,-1.578);
        numberLabel(s,'4',1.47,1.30,-1.57,.085);
      }else{
        const c=counter(plan,s);paper(c,.11,.95,.09,'registration-list');
        for(let i=0;i<3;i++)addPooledBox(c,.09,.006,.065,blue(),-.33+i*.12,.956,.11).name='conference-badge';
        addPooledBox(s,.85,.33,.05,dark(),1.13,1.78,-1.60);
        numberLabel(s,'302',1.13,1.78,-1.56,.15);
      }
      break;
    }
    case 'paint-sample-street': case 'paint-test-room': {
      room(s,set==='paint-test-room'?'#f6efe4':'#dceaf5','#d8c8b4');
      if(set==='paint-test-room'){
        // Put the two color samples above the eye line and between the actors,
        // not directly behind Asha's head.
        addPooledBox(s,.68,.46,.012,m('#b3ed45'),-.36,1.88,-1.76).name='neon-lime-test-patch';
        addPooledBox(s,.35,.33,.013,m('#6b8373'),.34,1.88,-1.758).name='sage-green-sample';
        addPooledBox(s,.83,.40,.41,wood(),-1.30,.25,-1.25).name='living-room-console';
        addPooledBox(s,.88,.04,.44,white(),-1.30,.47,-1.25);
        addPooledCyl(s,.105,.075,.22,14,wood(),1.38,.12,-1.24);
        const leaves=addPooledSphere(s,.20,10,8,green(),1.38,.37,-1.24);leaves.scale.set(.16,.24,.15);
      }else{
        shelf(s,-1.18,.94,3);
        for(let i=0;i<4;i++)addPooledCyl(s,.063,.063,.17,14,[blue(),white(),green()][i%3],-1.5+i*.20,1.22,-1.34);
      }
      const canX=set==='paint-test-room'?.05:.99;
      const can=addPooledCyl(s,.092,.092,.17,14,steel(),canX,.10,-.03);can.name='paint-sample-can';
      addPooledCyl(s,.098,.098,.018,14,m('#b3ed45'),canX,.194,-.03);
      break;
    }
    case 'rainy-office-lobby': {
      room(s,'#e6ecf2','#e6e2da');
      addPooledBox(s,2.10,1.80,.065,steel(),0,1.30,-1.69);
      addPooledBox(s,2.01,1.71,.075,blue(),0,1.30,-1.65).name='rainy-lobby-window';
      for(let i=0;i<24;i++){
        const rain=addPooledBox(s,.012,.22,.012,white(),-.90+(i%8)*.25,.66+Math.floor(i/8)*.53,-1.596);rain.rotation.z=-.22;
      }
      addPooledBox(s,.035,1.71,.09,steel(),0,1.30,-1.585);
      const umbrella=new THREE.Group();umbrella.name='broken-umbrella';umbrella.position.set(.98,.10,.03);umbrella.rotation.z=.10;
      addPooledCyl(umbrella,.011,.011,.48,8,steel(),0,.24,0);
      const broken=addPooledCyl(umbrella,.011,.011,.27,8,steel(),.06,.58,0);broken.rotation.z=-.52;
      for(let i=0;i<3;i++){const fabric=addPooledBox(umbrella,.085,.25,.028,dark(),.06+i*.03,.56-i*.02,0);fabric.rotation.z=-.40+i*.30;}
      addPooledBox(umbrella,.045,.09,.035,dark(),0,.052,0);s.add(umbrella);
      break;
    }
    case 'storm-apartment': {
      room(s,'#f6efe4','#d8c8b4');
      const frame=addPooledBox(s,1.62,1.30,.09,steel(),.95,1.60,-1.68);frame.name='storm-window';
      addPooledBox(s,1.51,1.19,.10,dark(),.95,1.60,-1.66);
      for(const x of [.50,.95,1.40]){
        const cloud=addPooledSphere(s,.20,10,8,steel(),x,1.91,-1.59);cloud.scale.set(.33,.16,.045);
      }
      for(let i=0;i<18;i++){
        const rain=addPooledBox(s,.013,.21,.012,blue(),.28+(i%6)*.24,1.12+Math.floor(i/6)*.27,-1.592);
        rain.rotation.z=-.20;
      }
      addPooledBox(s,.050,1.19,.11,steel(),.95,1.60,-1.56);
      addPooledBox(s,1.51,.05,.11,steel(),.95,1.60,-1.56);
      addPooledBox(s,.56,.045,.35,wood(),-1.24,.61,-.90);
      for(const x of [-1.47,-1.01])addPooledBox(s,.038,.60,.038,wood(),x,.30,-.90);
      phone(s,-1.24,.636,-.90);
      break;
    }
    case 'apartment-tour': {
      room(s,'#f6efe4','#d8c8b4');
      addPooledBox(s,1.34,1.12,.055,steel(),-1.16,1.58,-1.71);
      addPooledBox(s,1.26,1.04,.06,blue(),-1.16,1.58,-1.70).name='sunny-window';
      // Recessed open hall doorway showing the stacked in-unit washer/dryer.
      addPooledBox(s,.78,2.0,.08,wood(),1.28,1,-1.62);
      addPooledBox(s,.67,1.9,.085,dark(),1.28,1,-1.57);
      for(const y of [.48,1.23]){
        addPooledBox(s,.59,.71,.30,white(),1.28,y,-1.36).name=y<1?'in-unit-washer':'in-unit-dryer';
        const window=addPooledCyl(s,.22,.22,.035,14,steel(),1.28,y,-1.19);window.rotation.x=Math.PI/2;
        const door=addPooledCyl(s,.17,.17,.039,14,dark(),1.28,y,-1.17);door.rotation.x=Math.PI/2;
      }
      addPooledBox(s,.72,.08,.34,white(),-.85,.45,-.9).name='apartment-bench';
      for(const x of [-1.13,-.57])addPooledBox(s,.04,.45,.04,wood(),x,.225,-.9);
      break;
    }
  }
}

/** A phone call or video chat takes place in separate spaces. Objects are
 * placed relative to each participant's actual slot, rather than showing
 * a generic pair of empty rooms. */
export function buildRemoteCommunication(g:THREE.Group,plan:StageDirectorPlan) {
  if(!plan.remoteMedium)return;
  const group=new THREE.Group();group.name='remote-'+plan.remoteMedium;
  for(const slot of [...plan.leftSlots,...plan.rightSlots]){
    const seated=!slot.poseKind.startsWith('standing');
    if(plan.remoteMedium==='video'||seated){
      const x=slot.x,z=slot.z+.30;
      addPooledBox(group,.56,.032,.36,wood(),x,.71,z).name='remote-work-desk';
      for(const side of [-1,1])addPooledBox(group,.03,.70,.03,steel(),x+side*.24,.35,z+.10);
      if(plan.remoteMedium==='video'){
        // Display faces the participant; it is a laptop, not a third person.
        addPooledBox(group,.25,.010,.17,steel(),x,.734,z);
        const lid=addPooledBox(group,.25,.16,.014,dark(),x,.815,z+.07);lid.rotation.x=.10;lid.name='video-call-laptop';
        addPooledBox(group,.22,.13,.015,blue(),x,.815,z+.061).rotation.x=.10;
      }else phone(group,x+.10,.73,z);
    }else{
      const x=slot.x+(slot.x<0?-.27:.27);
      addPooledBox(group,.30,.028,.25,wood(),x,.78,-.05);
      addPooledBox(group,.035,.78,.035,steel(),x,.39,-.05);
      phone(group,x,.798,-.05);
    }
  }
  // Story-specific objects belong to the caller's room, not to the remote agent.
  if(plan.sceneId==='l58-conv-1'){
    addPooledBox(group,.48,1.55,.32,steel(),1.35,.78,-1.39).name='broken-refrigerator';
    addPooledBox(group,.43,.035,.33,dark(),1.35,1.08,-1.37);
    addPooledBox(group,.03,.22,.04,dark(),1.50,.77,-1.20);
  }
  if(plan.sceneId==='l59-conv-1'){
    addPooledBox(group,.69,.88,.40,wood(),1.25,.44,-1.35);
    addPooledBox(group,.73,.042,.47,white(),1.25,.90,-1.35);
    addPooledBox(group,.35,.035,.26,steel(),1.25,.928,-1.30).name='leaking-kitchen-sink';
    addPooledBox(group,.39,.55,.04,dark(),1.25,.36,-1.128).name='open-sink-cabinet';
    addPooledCyl(group,.029,.029,.32,14,steel(),1.22,.42,-1.06);
    const valve=new THREE.Group();valve.name='turnable-shut-off-valve';valve.position.set(1.30,.36,-1.025);
    addPooledCyl(valve,.055,.055,.025,14,steel(),0,0,0).rotation.x=Math.PI/2;
    addPooledBox(valve,.11,.025,.035,steel(),0,0,.019);group.add(valve);
    const puddle=addPooledSphere(group,.20,10,8,blue(),1.21,.009,-.80);puddle.scale.set(.24,.009,.16);puddle.name='leak-puddle';
  }
  if(plan.sceneId==='l75-conv-1'){
    // The found case is beside the host, never beside Jisoo.
    addPooledBox(group,.30,.025,.24,wood(),-1.35,.82,-.15);
    addPooledBox(group,.035,.81,.035,steel(),-1.35,.405,-.15);
    const caseMesh=addPooledSphere(group,.05,10,8,white(),-1.35,.863,-.15);
    caseMesh.scale.set(.036,.028,.024);caseMesh.name='found-earbuds-case';
  }
  g.add(group);
}
