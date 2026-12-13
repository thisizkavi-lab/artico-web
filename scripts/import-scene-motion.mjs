// Import the real Rocketbox locomotion and action takes from the exact
// MIT-licensed animation archive already used by Artico's base cast.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { AnimationClip } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const source=process.argv[2];
if(!source)throw Error('Supply the extracted animation GLB directory');
const sourceHashes={
 female:'27a7c5b08461ce8c714f4377c0464efb49f9240f8cb609933fc07d65c110f389',
 male:'10d4eafc626f2791940b88f623143c50ee03769095601f5177f6b361b3574583'
};
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
for(const [rig,hash] of Object.entries(sourceHashes)){
 const bytes=readFileSync(join(source,'rocketbox-anims-'+rig+'.glb'));
 if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Unexpected animation source: '+rig);
 const gltf=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const idle=JSON.parse(readFileSync(new URL('../public/models/studio/'+rig+'.json',import.meta.url),'utf8')).idle_breathe;
 const idlePelvis=idle.tracks.find(t=>t.name==='Bip01_Pelvis.position').values.slice(0,3);
 const result={};
 for(const name of ['stroll','wave','phone_talk','phone_text']){
   const original=gltf.animations.find(c=>c.name===name);
   if(!original)throw Error('Missing licensed take '+name+' for '+rig);
   const tracks=original.tracks.filter(t=>t.name==='Bip01_Pelvis.position'||
     /^Bip01_(Pelvis|Spine[12]?|Neck|Head|[LR]_(Thigh|Calf|Foot|Toe0|Clavicle|UpperArm|Forearm|Hand|Finger\d+))\.quaternion$/.test(t.name)).map(t=>{
       const track=t.clone();
       if(track.name==='Bip01_Pelvis.position'){
         const start=Array.from(track.values.slice(0,3));
         // A tracking camera moves along the path; the actor's horizontal
         // root stays centered, retaining the recorded vertical step motion.
         for(let i=0;i<track.values.length;i+=3){
           track.values[i]=idlePelvis[0];
           track.values[i+1]=idlePelvis[1]+track.values[i+1]-start[1];
           track.values[i+2]=idlePelvis[2];
         }
       }
       return track;
   });
   const clip=new AnimationClip(name,original.duration,tracks);
   if(!clip.validate()||tracks.length<25)throw Error('Invalid converted clip: '+rig+'/'+name);
   result[name]=AnimationClip.toJSON(clip);
   console.log('MOTION',rig,name,clip.duration,tracks.length);
 }
 writeFileSync(new URL('../public/models/studio/locomotion-'+rig+'.json',import.meta.url),JSON.stringify(result)+'\n');
}
