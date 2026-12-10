import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../temp/siamese-cat-transcriber/browser/transcription-worker.js',import.meta.url),'utf8');
async function exercise(gpu,failGpu=false,failCpu=false) {
 const devices=[],messages=[];
 const context={self:{navigator:{gpu},postMessage:m=>messages.push(m)},mockFactory:async(_task,_model,{device})=>{devices.push(device);return async()=>{if((device==='webgpu'&&failGpu)||(device==='wasm'&&failCpu))throw Error('inference unavailable');return{text:'Synthetic test',chunks:[{text:'Synthetic test',timestamp:[0,1]}]}}}};
 vm.createContext(context);vm.runInContext(source+';pipelineFactory=mockFactory;this.run=transcribe;',context);
 await context.run({samples:new Float32Array(10),model:'tiny',language:'en'});return{devices,messages};
}
test('CPU works when WebGPU is not exposed',async()=>{const r=await exercise(undefined);assert.deepEqual(r.devices,['wasm']);assert.equal(r.messages.at(-1).engine,'CPU')});
test('an exposed WebGPU API without an adapter uses CPU directly',async()=>{const r=await exercise({requestAdapter:async()=>null});assert.deepEqual(r.devices,['wasm'])});
test('a rejected GPU adapter request uses CPU directly',async()=>{const r=await exercise({requestAdapter:async()=>{throw Error('adapter unavailable')}});assert.deepEqual(r.devices,['wasm'])});
test('GPU inference failure retries the same samples on CPU',async()=>{const r=await exercise({requestAdapter:async()=>({})},true);assert.deepEqual(r.devices,['webgpu','wasm']);assert.equal(r.messages.at(-1).text,'Synthetic test');assert.equal(r.messages.at(-1).engine,'CPU')});
test('CPU inference errors remain visible and are not retried indefinitely',async()=>{await assert.rejects(()=>exercise(undefined,false,true),/inference unavailable/)});
