import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
const start=source.indexOf('  const loadActiveItem = async ');
const end=source.indexOf('\n  const reset = ',start);
assert.ok(start>=0&&end>start);
async function load(dataset) {
 const state={items:[{file:{name:'synthetic.jpg',size:123},rotation:0}],results:[]};
 const fields=()=>({value:'',textContent:'',src:''});
 const els={widthInput:fields(),heightInput:fields(),fileName:fields(),fileMeta:fields(),tinyPreview:fields()};
 const context={state,els,document:{body:{dataset}},URL:{createObjectURL:()=> 'blob:synthetic'},revokeUrl(){},decodeItem:async()=>({bitmap:{width:1600,height:1200},type:'image/jpeg',source:{}}),hasTransparency:async()=>false,orientedDimensions:()=>({width:1600,height:1200}),formatBytes:()=> '123 B',updatePercentageUI(){},updateQualityUI(){},renderBatchList(){},showPreview(){},getResultForActive:()=>false,setError(e){if(e)throw Error(e)},console};
 vm.createContext(context);vm.runInContext(source.slice(start,end)+';this.run=loadActiveItem;',context);await context.run(0,true);return els;
}
test('passport page keeps promised default dimensions after source decode',async()=>{
 const els=await load({presetWidth:'413',presetHeight:'531'});assert.equal(Number(els.widthInput.value),413);assert.equal(Number(els.heightInput.value),531);
});
test('ordinary image pages initialize to the source dimensions',async()=>{
 const els=await load({});assert.equal(Number(els.widthInput.value),1600);assert.equal(Number(els.heightInput.value),1200);
});
