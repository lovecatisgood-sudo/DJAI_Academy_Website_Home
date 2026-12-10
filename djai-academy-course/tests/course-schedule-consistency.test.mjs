import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const app=new URL('../app/',import.meta.url);
const read=p=>readFileSync(new URL(p,app),'utf8');
const pages=['page.jsx','en/page.jsx','vi/page.jsx','CourseDetailPage.jsx','detail/page.jsx','detail/en/page.jsx','detail/vi/page.jsx'];
test('undated lesson enquiry never advertises the expired August event',()=>{
 for(const p of pages) assert.doesNotMatch(read(p),/2026-08-22|22 August 2026|22 สิงหาคม 2026|22 tháng 8, 2026|<strong>22<\/strong>/,p);
});
test('undated curriculum carries no scheduled Event or limited-availability offer',()=>{
 for(const p of ['CourseDetailPage.jsx','detail/vi/page.jsx']) assert.doesNotMatch(read(p),/"@type": "Event"|EventScheduled|LimitedAvailability|startDate:|endDate:/,p);
});
test('next-lesson calls to action use the established public contact email',()=>{
 const link=read('CourseContactLink.jsx');
 assert.match(read('lib/courseEnquiry.js'),/mailto:contact@djai\.academy/);
 assert.doesNotMatch(link,/fetch\(|school\.djai|window\.location/);
 for(const p of ['page.jsx','en/page.jsx','vi/page.jsx','CourseDetailPage.jsx','detail/vi/page.jsx','ChineseCoursePage.jsx']) {
  assert.match(read(p),/CourseContactLink/,p);assert.doesNotMatch(read(p),/CourseRegistrationLink/,p);
 }
});
test('price and venue remain truthful while schedule is by enquiry',()=>{
 assert.match(read('en/page.jsx'),/5,999/);assert.match(read('page.jsx'),/5,999/);assert.match(read('vi/page.jsx'),/5\.999/);
 for(const p of ['page.jsx','en/page.jsx','vi/page.jsx','CourseDetailPage.jsx','detail/vi/page.jsx']) assert.match(read(p),/Siamese Cat Learning Center/,p);
});

test('Thai metadata and English cohort heading match an undated enquiry',()=>{
 const layout=read('layout.jsx');
 assert.doesNotMatch(layout,/จองที่นั่ง|สร้างบัญชี DJAI School/);
 assert.match(layout,/ติดต่อ.*รอบเรียนถัดไป/);
 assert.doesNotMatch(read('en/page.jsx'),/Limited Seats/);
});

test('contact CTA preserves native navigation and consent-gated enquiry measurement',async()=>{
 const {recordCourseEnquiry}=await import('../app/lib/courseEnquiry.js');
 const calls=[];const storage={version:1,analytics:true,advertising:false,savedAt:Date.now()};
 const env={localStorage:{getItem:()=>JSON.stringify(storage)},gtag:(...args)=>calls.push(args),location:{pathname:'/course/en/'},document:{documentElement:{lang:'en'}}};
 recordCourseEnquiry(env);
 assert.equal(calls.length,1);assert.equal(calls[0][1],'enquiry_start');
 assert.deepEqual(calls[0][2],{source_path:'/course/en/',locale:'en',cluster:'course',destination_type:'email',course_id:'ai-masterclass'});
 storage.analytics=false;recordCourseEnquiry(env);assert.equal(calls.length,1);
 storage.analytics=true;storage.savedAt=0;recordCourseEnquiry(env);assert.equal(calls.length,1);
 assert.doesNotMatch(read('CourseContactLink.jsx'),/preventDefault|fetch\(/);
 assert.match(read('CourseContactLink.jsx'),/onClick/);
});
