// Local browser adapter for @myriaddreamin/typst-ts-web-compiler 0.7.0.
// No host filesystem access, online package registry, default online fonts, or uploaded source.
import init, { TypstCompilerBuilder } from './typst-bindgen.mjs';
const coreFonts = ['LibertinusSerif-Regular.otf','LibertinusSerif-Bold.otf','LibertinusSerif-Italic.otf','LibertinusSerif-BoldItalic.otf','SourceSans3-Regular.otf','SourceSans3-Bold.otf','SourceSans3-It.otf','SourceSans3-BoldIt.otf'];
let wasmReady;
async function bytes(name) {
 const url = new URL(name,import.meta.url);
 const r = await fetch(url,{credentials:'omit', redirect:'error',referrerPolicy:'no-referrer'});
 if(!r.ok) throw new Error('Cannot load bundled typeface ('+r.status+').'); 
 return new Uint8Array(await r.arrayBuffer());
}
export async function createLocalCompiler({includeCJK=false,includeDevanagari=false}={}) {
 if(!wasmReady) wasmReady=init({module_or_path:new URL('compiler.wasm',import.meta.url)}).catch(e=>{wasmReady=undefined;throw e;});
 const files=[...coreFonts];
 if(includeCJK) files.push('NotoSansCJKjp-Regular.otf');
 if(includeDevanagari) files.push('NotoSansDevanagari.ttf');
 const [,data]=await Promise.all([wasmReady,Promise.all(files.map(f=>bytes('fonts/'+f)))]);
 let builder=new TypstCompilerBuilder(), raw;
 try {
   builder.set_dummy_access_model();
   for(const f of data) await builder.add_raw_font(f);
   const consumingBuilder=builder;builder=undefined;
   raw=await consumingBuilder.build();
 } finally {if(builder)builder.free();}
 return {
   addSource(path,source){return raw.add_source(path,source);},
   mapShadow(path,bytes){return raw.map_shadow(path,bytes);},
   resetShadow(){raw.reset_shadow();},
   reset(){raw.reset();},
   async compile({mainFilePath='/main.typ',root=undefined,format=1,diagnostics='full',inputs=undefined}={}) {
     const world=raw.snapshot(root, mainFilePath, inputs?Object.entries(inputs):undefined);
     try{return await world.get_artifact(format,diagnostics==='none'?1:diagnostics==='unix'?2:3);}
     finally{world.free();}
   },
   free(){if(raw){raw.free();raw=undefined;}}
 };
}
