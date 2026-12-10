import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('Wi-Fi instructions follow the network fields rather than asking for a website link',()=>{
 const s=read('../app/en/page.tsx');assert.doesNotMatch(s,/<h3>Paste your link<\/h3>/);assert.match(s,/qrInputInstruction/);
});

test('each payload family has relevant localized input instructions',async()=>{
 const {qrInputInstruction}=await import('../app/qr-instructions.ts');
 for(const locale of ['en','th','vi'])for(const mode of ['url','wifi','vcard','text','email','whatsapp','logo']){
  const copy=qrInputInstruction(mode,locale);assert.ok(copy.title&&copy.text);
 }
 assert.match(qrInputInstruction('wifi','en').text,/SSID.*security.*password/);
 assert.match(qrInputInstruction('email','en').text,/does not send/);
 assert.match(qrInputInstruction('whatsapp','en').text,/country code/);
});
