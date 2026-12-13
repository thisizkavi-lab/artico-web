import * as THREE from 'three';
import type { StageDirectorPlan } from './environments3d';
import { addPooledBox, addPooledCyl, addPooledPlane, addPooledSphere, getPooledStdMat } from './geoMatPool';

export type SceneSetKind =
  | 'pub' | 'home-goods' | 'deli' | 'checkout' | 'fitting-room' | 'shoe-store'
  | 'clothing-return' | 'parcel-counter' | 'hair-salon' | 'market-stall'
  | 'bank' | 'apartment-tour' | 'leasing';

// Share the established stage material palette rather than expanding the global GPU pool.
const palette: Record<string,[string,number,number]> = {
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
  c.position.set(-.18*dir,0,-.08);c.rotation.y=.22*dir;
  addPooledBox(c,1.16,.9,.44,wood(),0,.45,0);
  addPooledBox(c,1.22,.045,.5,white(),0,.922,0);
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
