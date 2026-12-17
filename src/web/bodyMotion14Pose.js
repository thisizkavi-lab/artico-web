// The authoring timeline drives the same poses in replay, the reduced-motion
// stepper and the evidence harness. Coordinates are not tied to screen pixels.
const ease=x=>{const q=Math.max(0,Math.min(1,x));return q*q*(3-2*q)}
const step=(t,a,b)=>ease((t-a)/(b-a))
const beat=(t,a,b,c)=>step(t,a,b)*(1-step(t,b,c))
const hold=(t,a,b,c,d)=>step(t,a,b)*(1-step(t,c,d))

export const bodyActionTimeline=Object.freeze({
 blink:{duration:2.62,poses:[.3,1.18,1.49]},
 'bow (gesture)':{duration:3.4,poses:[.30,1.60,2.85]},
 clap:{duration:2.8,poses:[.30,.88,1.75]},
 nod:{duration:2.8,poses:[.30,.89,1.88]},
 'shake your head':{duration:2.95,poses:[.30,.82,1.45]},
 shrug:{duration:3.1,poses:[.25,1.52,2.82]},
 breathe:{duration:4.15,poses:[.20,1.00,1.94]},
 'hold your breath':{duration:4.5,poses:[.22,1.45,3.7]},
 cough:{duration:3.42,poses:[.20,1.20,1.91]},
 shiver:{duration:2.9,poses:[.27,1.06,1.63]},
 sigh:{duration:3.75,poses:[.30,1.03,3.10]},
 sneeze:{duration:3.25,poses:[.28,1.05,1.46]},
})
export const isArticulatedBodyAction=term=>Object.hasOwn(bodyActionTimeline,term)
export function bodyActionPose(term,t){
 t=Math.max(0,Math.min(t,bodyActionTimeline[term]?.duration??0))
 const wave=(a,b,n)=>t<=a||t>=b?0:(.5-.5*Math.cos(2*Math.PI*n*(t-a)/(b-a)))
 const f={t,closed:0,tilt:0,yaw:0,clap:0,shoulders:0,chest:0,elbow:0,pitch:0,tremor:0,air:0,folded:false}
 switch(term){
  case 'blink': f.closed=hold(t,1.00,1.13,1.22,1.39);break
  case 'bow (gesture)': f.tilt=35*hold(t,.53,1.28,1.92,2.71);break
  case 'clap': f.clap=Math.max(beat(t,.42,.88,1.14),beat(t,1.32,1.75,2.08));break
  case 'nod': f.tilt=18*beat(t,.45,.89,1.31)+17*beat(t,1.48,1.87,2.26);break
  case 'shake your head': f.yaw=-beat(t,.42,.82,1.13)+beat(t,1.05,1.45,1.78)-.78*beat(t,1.72,2.05,2.33)+.72*beat(t,2.2,2.5,2.79);break
  case 'shrug': f.shoulders=14*hold(t,.50,1.16,1.77,2.58);break
  case 'breathe': f.chest=wave(.20,4.00,2);break
  case 'hold your breath': f.chest=hold(t,.36,1.07,2.91,3.61);break
  case 'cough':
    f.elbow=hold(t,.42,.94,2.14,2.73)
    f.pitch=13*beat(t,1.03,1.21,1.43)+12*beat(t,1.74,1.92,2.15)
    f.chest=-f.pitch/24
    f.shoulders=f.pitch*.28
    f.closed=f.pitch/14
    break
  case 'shiver':
    f.folded=true
    f.tremor=2.5*Math.sin(2*Math.PI*8*t)*hold(t,.4,.56,1.96,2.38)
    f.shoulders=4+f.tremor
    break
  case 'sigh':
    f.shoulders=11*hold(t,.28,.99,1.15,2.92)
    f.chest=.78*hold(t,.29,.99,1.18,2.87)
    f.air=hold(t,1.20,1.49,2.60,3.16)
    f.pitch=4*hold(t,1.34,2.20,2.88,3.55)
    break
  case 'sneeze':
    f.elbow=hold(t,.48,1.22,1.76,2.42)
    f.pitch=-9*beat(t,.45,1.04,1.28)+19*beat(t,1.30,1.47,1.72)
    f.closed=hold(t,1.20,1.41,1.54,1.79)
    f.chest=.65*beat(t,.51,1.08,1.34)-.63*beat(t,1.34,1.49,1.77)
    f.shoulders=f.pitch*.28
    break
 }
 return f
}
