import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../app/'+p,import.meta.url),'utf8');
test('product and watermark guides expose the verified Apple listing',()=>{
 for(const p of ['Cam_PDF_Scan_Signer_QR-Gen/page.jsx','Cam_PDF_Scan_Signer_QR-Gen/guides/remove-camscanner-watermark-free/page.jsx','Cam_PDF_Scan_Signer_QR-Gen/guides/LocalizedWatermarkGuidePage.jsx'])assert.match(read(p),/CAM_PDF_APP_STORE_URL/,p);
});
test('iPhone terms are explicit and pending-link copy is retired',()=>{
 const en=read('Cam_PDF_Scan_Signer_QR-Gen/guides/remove-camscanner-watermark-free/page.jsx');assert.doesNotMatch(en,/iPhone listing is not linked/);assert.match(en,/two exports each week/i);assert.match(en,/sign-in is optional/i);
});
