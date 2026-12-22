(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var saved=function(k){try{return localStorage.getItem(k)}catch(e){return null}};
var pref=saved('klang')||'';
var lang=pref||((navigator.language||'th').indexOf('th')===0?'th':'en');
var T=function(th,en){return lang==='en'?en:th};
window.kxSetLang=function(v){try{v?localStorage.setItem('klang',v):localStorage.removeItem('klang')}catch(e){}location.reload()};

/* ---------- พจนานุกรม ไทย → อังกฤษ (แทนที่ตามวลี เรียงจากยาวไปสั้น) ---------- */
var D=('ใบบันทึกงานบริการ=Service Record|ใบงานบริการ บริษัท คีแมค จำกัด=Service Sheet, KIMAC Co., Ltd.|ใบงานบริการ=Service sheet|บันทึกงานบริการคีแมค=KIMAC Service Records|ระบบบันทึกงานบริการ=Service Log System|บริษัท คีแมค จำกัด=KIMAC Co., Ltd.|KIMAC สงวนลิขสิทธิ์=KIMAC. All rights reserved.|ลิขสิทธิ์=Copyright|ผู้พัฒนาระบบ=Developer|อัปเดตล่าสุด=Last updated|เกี่ยวกับ=About|'
+'สถานะงาน=Job status|ทุกสถานะ=All statuses|กำลังดำเนินการ=In progress|เสร็จสิ้น=Completed|อนุมัติแล้ว=Approved|อนุมัติ=Approve|สถานะ=Status|ช่างผู้รับผิดชอบ=Technician in charge|ช่างผู้ให้บริการ=Service technician|ลายเซ็นช่างผู้ให้บริการ=Service technician signature|ลายเซ็นช่าง=Technician signature|ลายเซ็นลูกค้า / ผู้ตรวจรับงาน=Customer / inspector signature|ลายเซ็นลูกค้า=Customer signature|ชื่อผู้เซ็นรับงาน=Signer name|ชื่อผู้เซ็น=Signer name|ผู้เซ็นรับงาน=Signed by|เซ็นรับงานเรียบร้อยแล้ว=Signed successfully|เซ็นรับงานเรียบร้อย=Signed successfully|ยืนยันเซ็นรับงาน=Confirm signature|เซ็นรับงาน=Sign for job|เซ็นใบงานครบแล้ว=Fully signed|ช่างและลูกค้าเซ็นชื่อครบทั้งคู่=Technician and customer have both signed|กรุณาเซ็นชื่อในกรอบ=Please sign in the box|ขอบคุณครับ ลายเซ็นถูกบันทึกเข้าระบบแล้ว=Thank you. Your signature has been saved.|เมื่อกดยืนยัน ลายเซ็นจะถูกบันทึกเข้าใบงานทันที และเซ็นได้เพียงครั้งเดียว=Once confirmed, your signature is saved to the job immediately and can only be signed once.|ลิงก์ไม่ถูกต้องหรือหมดอายุแล้ว=This link is invalid or has expired|ลิงก์มีอายุ 1 วัน กรุณาขอลิงก์ใหม่จากเจ้าหน้าที่=This link is valid for 1 day. Please ask staff for a new link.|ลิงก์ไม่ถูกต้อง=Invalid link|ประเมินการทำงานของช่าง=Rate the technician|กรุณาเลือกผลการประเมินความพึงพอใจในงานบริการ=Please select your satisfaction rating|กรุณาเลือกผลการประเมินการทำงานของช่าง=Please select a rating|ข้อเสนอแนะ / ติชม (ไม่บังคับ)=Comments (optional)|ข้อเสนอแนะ / ติชม=Comments|พิมพ์ข้อเสนอแนะ (ถ้ามี)=Type your comments (if any)|ข้อเสนอแนะ=Comments|ดีมาก=Excellent|พอใช้=Fair|ปรับปรุง=Needs improvement|ยังไม่ประเมิน=Not rated|ประเมินแล้ว=Rated|ผลประเมินจากลูกค้า=Customer rating|ผลประเมิน=Rating|รายงานคะแนนประเมินการทำงานของช่าง=Technician rating report|รายงานคะแนนประเมิน=Rating report|สรุปคะแนนรายช่าง=Rating summary by technician|คะแนนเฉลี่ยรวม=Overall average score|คะแนนเฉลี่ย (เต็ม 4)=Average score (out of 4)|คะแนน (เต็ม 4)=Score (out of 4)|เฉลี่ย (/4)=Average (/4)|รายละเอียดคะแนน=Score details|ยังไม่มีคะแนนประเมิน=No ratings yet|ยังไม่มีคะแนน=No score yet|รายละเอียดผลประเมินและข้อเสนอแนะ=Rating and comment details|ใบงานที่เลือกยังไม่มีผลประเมินจากลูกค้า=The selected jobs have no customer ratings yet|'
+'ส่วนที่ 1 ข้อมูลลูกค้า=Part 1 Customer info|ส่วนที่ 2 ข้อมูลเครื่องจักร=Part 2 Machine info|ส่วนที่ 3 รายการอะไหล่ที่เปลี่ยน=Part 3 Replaced parts|ส่วนที่ 4 ประเภทค่าบริการ=Part 4 Service fee type|ส่วนที่ 5 ลูกค้า / ผู้ให้บริการ=Part 5 Customer / service provider|รายการอะไหล่/บริการ=Parts / services|รายการอะไหล่=Parts list|บริษัท / ห้างฯ / ร้าน ลูกค้า=Customer company / shop|บริษัท / ลูกค้า=Company / customer|บริษัท=Company|ที่อยู่/หน้างาน=Address / site|ที่อยู่=Address|เครื่อง/อุปกรณ์=Machine / equipment|ชื่อเครื่อง=Machine name|เครื่อง=Machine|ประเภทงาน=Job type|ติดตั้งเครื่องจักร=Machine installation|ซ่อมบำรุง=Repair / maintenance|ติดตั้ง=Installation|วันที่ออกงาน=Job date|วันที่บริการ=Service date|วันที่ซื้อ=Purchase date|วันที่ส่งงาน=Dispatch date|วันที่เริ่มค้าง=Overdue start date|วันที่=Date|เวลาจบงาน=End time|เวลาเริ่ม=Start time|เวลา=Time|สถานที่บริการ=Service location|สถานที่=Location|ต่างจังหวัด=Upcountry|กรุงเทพฯ/ปริมณฑล=Bangkok / vicinity|ในรับประกัน=In warranty|นอกรับประกัน=Out of warranty|การรับประกัน=Warranty|ค่าปรับต่อวัน (บาท — ถ้ามี)=Daily penalty (baht, if any)|จ่ายแล้ว=Paid|ฟรี=Free|ประเภทค่าบริการ=Fee type|ยอดรวมสุทธิ=Net total|รวมยอดสุทธิ=Net total|รวมทั้งสิ้น=Grand total|รวมทั้งหมด=Total|ยอดรวม=Total|รวมยอด=Total|ยอดเงิน (฿)=Amount (฿)|ยอดเงิน=Amount|ราคา=Price|จำนวน=Qty|หน่วย=Unit|ลำดับ=No.|รหัส=Code|รุ่น=Model|บาท=baht|ไม่ระบุช่าง=Unassigned|ไม่ระบุปี=No year|ไม่ระบุเดือน=No month|ไม่ระบุตำแหน่ง=No position|ไม่ระบุ=Not specified|หมายเหตุ / รายละเอียดงาน=Notes / job details|หมายเหตุ=Notes|รายละเอียดเพิ่มเติม...=More details...|รายละเอียด=Details|ติดต่อคุณ=Contact|ผู้ติดต่อ=Contact person|ชื่อ-นามสกุล=Full name|ชื่อช่างผู้ให้บริการ=Service technician name|ชื่อช่าง=Technician name|ชื่อผู้รับงาน=Assignee name|เบอร์โทรศัพท์=Phone number|เบอร์โทร=Phone|อีเมลหรือรหัสผ่านไม่ถูกต้อง=Incorrect email or password|รูปแบบอีเมลไม่ถูกต้อง=Invalid email format|อีเมล=Email|รหัสผ่าน (อย่างน้อย 6 ตัว)=Password (at least 6 characters)|รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร=Password must be at least 6 characters|รหัสผ่าน=Password|ลืมรหัสผ่าน?=Forgot password?|เปลี่ยนรหัสผ่าน=Change password|ส่ง Email รีเซ็ตรหัสผ่านแล้ว=Password reset email sent|ส่ง Email รีเซ็ตรหัสผ่าน=Send password reset email|สมัครสมาชิก=Register|สมัครสำเร็จ! กรุณา Login=Registered! Please sign in|กำลังสมัคร...=Registering...|เข้าสู่ระบบสำเร็จ!=Signed in!|กำลังเข้าสู่ระบบ...=Signing in...|เข้าสู่ระบบบัญชีอื่น=Sign in to another account|เข้าสู่ระบบ=Sign in|ออกจากระบบ=Sign out|สลับบัญชี=Switch account|สลับไปบัญชี=Switch to account|กรุณากรอกอีเมลและรหัสผ่าน=Please enter email and password|กรุณากรอกข้อมูลให้ครบ=Please fill in all fields|กรุณากรอกชื่อผู้รับงาน=Please enter assignee name|กรุณากรอกชื่อ=Please enter a name|กรุณากรอกวันที่และสถานที่=Please enter date and location|กรุณาเลือกช่างอย่างน้อย 1 คน=Select at least 1 technician|ขอลิงก์บ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่=Too many requests. Please wait and try again.|'
+'ประวัติใบงาน=Job history|ใบงานทั้งหมด=All jobs|ใบงานรายช่าง=Jobs by technician|ใบงานของ=Jobs of|ใบงาน=Jobs|งานของฉัน=My jobs|งานวันนี้=Today’s jobs|ไม่มีงานวันนี้=No jobs today|งานแอดมินส่ง=Assigned by admin|งานจากแอดมิน=Jobs from admin|งานที่ได้รับ=Received jobs|งานถูกยกเลิก=Job cancelled|งาน=Job|ค้นหาขั้นสูง=Advanced search|ค้นหา บริษัท / เลขใบงาน / ช่าง...=Search company / job no. / technician...|ค้นหาชื่อลูกค้า=Search customer name|พิมพ์คำค้นเพื่อแสดงรายชื่อ=Type to search customers|เลขใบงาน=Job number|ไม่มีเลขที่=No number|ไม่พบใบงานตามเงื่อนไขที่เลือก=No jobs match the selected filters|ไม่พบใบงาน=No jobs found|ไม่พบลูกค้า=No customers found|ไม่มีข้อมูลตามตัวกรองที่เลือก=No data for the selected filters|ไม่มีข้อมูล=No data|ยังไม่มีใบงาน=No jobs yet|ยังไม่มีงานของคุณ=You have no jobs yet|ยังไม่มีงานที่ได้รับ=No received jobs yet|กรองผลลัพธ์=Apply filter|กรองช่วงเวลา=Date range|ล้างตัวกรอง Export แล้ว=Export filters cleared|ล้างตัวกรอง=Clear filters|ล้างทั้งหมด=Clear all|ล้าง=Clear|เลือกทั้งหมด=Select all|ทั้งหมด (ทุกคน)=All (everyone)|ทั้งหมด=All|ทุกคน=Everyone|ตั้งแต่วันที่=From date|ถึงวันที่=To date|ตั้งแต่=From|ช่วงวันที่ (เพิ่มเติม)=Date range (extra)|ช่วงวันที่=Date range|เดือน (เลือกได้หลายเดือน)=Months (multiple)|เดือนนี้=This month|ปีนี้=This year|3 เดือน=3 months|6 เดือน=6 months|เดือน=Month|วันนี้=Today|เมื่อวาน=Yesterday|วันก่อน=days ago|โหลดใหม่=Reload|รีเฟรช=Refresh|กำลังโหลดใบงาน...=Loading job...|กำลังโหลดทีมงาน...=Loading team...|กำลังโหลด...=Loading...|กำลังบันทึก...=Saving...|กำลังลบ...=Deleting...|กำลังโอน...=Transferring...|กำลังส่งลิงก์...=Sending link...|กำลังเตรียมข้อมูล...=Preparing data...|กำลังสร้าง PDF...=Creating PDF...|กำลังสร้างไฟล์ Excel...=Creating Excel file...|กลับ=Back|ยกเลิก=Cancel|บันทึกสิทธิ์แล้ว=Permissions saved|บันทึกสิทธิ์=Save permissions|บันทึกโปรไฟล์สำเร็จ=Profile saved|บันทึกโน้ตแล้ว=Note saved|บันทึกโน้ต=Save note|บันทึกไม่สำเร็จ=Save failed|บันทึก & แจ้งเตือนช่าง=Save & notify technician|บันทึก=Save|แก้ไขโปรไฟล์=Edit profile|แก้ไขโน้ต=Edit note|แก้ไข=Edit|เพิ่มโน้ตของคุณ=Add your note|เพิ่มโน้ต=Add note|เพิ่มเติม=more|เพิ่ม=Add|สร้างใหม่=New|ส่งงานให้ช่าง=Assign to technician|ส่งงานให้=Assign to|ประวัติการส่งงาน=Dispatch history|ส่งงาน=Assign|ส่งสำเร็จ=Sent|ส่งแล้ว=Sent|ส่งโดย=Sent by|ช่างที่รับงาน=Assigned technicians|ช่างบริการ=Service technician|ช่าง=Technician|ทีมงานทั้งหมด=All team members|ทีมงาน=Team|ตำแหน่งกำหนดเอง=Custom position|ตำแหน่งปัจจุบัน=Current position|ตำแหน่ง=Position|พนักงาน=Staff|หัวหน้าช่างบริการ=Lead service technician|หัวหน้า=Lead|ผู้จัดการฝ่ายขาย=Sales manager|วิศวกรฝ่ายขาย=Sales engineer|ฝ่ายประสานงานขาย=Sales coordination|ฝ่ายขาย=Sales|การตลาด=Marketing|แอดมิน=Admin|บทบาท=Role|ผู้ใช้=User|ลบสมาชิก=Remove member|'
+'ธีมแอป=App theme|ธีมมืด=Dark theme|สว่าง=Light|มืด=Dark|อัตโนมัติ=Auto|ตั้งค่า=Settings|ข้อมูลส่วนตัว=Personal info|ชื่อ, ตำแหน่ง, เบอร์โทร=Name, position, phone|การแจ้งเตือน Admin=Admin notifications|ประวัติแจ้งเตือน=Notification history|การแจ้งเตือน=Notifications|เปิดแจ้งเตือนงานใหม่=Enable new-job notifications|เปิดแจ้งเตือนแล้ว=Notifications enabled|ปิดแจ้งเตือนแล้ว=Notifications disabled|ยังไม่มีการแจ้งเตือน=No notifications yet|อ่านแล้วทั้งหมด=Mark all as read|ยังไม่อ่าน=Unread|รับทราบ=Acknowledge|รายงาน / สรุปยอด=Reports / Summary|สถิติใบงาน รายได้ และสถานะ=Job, revenue and status statistics|รายงานยอด=Summary report|รายงานใบงานบริการ=Service sheet report|รายงาน=Report|รายได้รายช่าง (฿)=Revenue by technician (฿)|รายได้รวม (฿)=Total revenue (฿)|รายได้เดือนนี้ (฿)=Revenue this month (฿)|เฉลี่ยต่อเดือน (฿)=Monthly average (฿)|รายได้ 6 เดือนล่าสุด (฿)=Revenue, last 6 months (฿)|จำนวนใบงาน 6 เดือนล่าสุด=Jobs, last 6 months|สัดส่วนสถานะใบงาน=Jobs by status|จำนวนใบงาน=Number of jobs|รายได้ (฿)=Revenue (฿)|รายช่าง=By technician|ข้อมูล=Data|Export ข้อมูล (PDF / Excel)=Export data (PDF / Excel)|Export ข้อมูล=Export data|Export แบบเลือกละเอียด + รายงานคะแนนประเมิน=Advanced export + rating report|Export แบบเลือกละเอียด=Advanced export|Export PDF สำเร็จ=PDF exported|Export Excel สำเร็จ=Excel exported|Export สำเร็จ=Export complete|เลือกรูปแบบไฟล์=Choose file format|เลือกช่วงวันที่ ช่าง แล้วเลือกรูปแบบไฟล์=Choose date range and technician, then file format|สรุปใบงานทั้งหมด (.xlsx)=All jobs summary (.xlsx)|แยกใบงานปี/เดือน (ZIP)=Jobs by year/month (ZIP)|ประเภทรายงาน=Report type|รายการใบงาน=Job list|หัวข้อที่ต้องการในไฟล์=Columns in file|กรุณาเลือกหัวข้ออย่างน้อย 1 อย่าง=Select at least 1 column|ลูกค้า=Customer|ดูรายงาน=View report|สร้าง PDF=Create PDF|จัดการงาน (Admin)=Admin tools|จัดการสิทธิ์=Manage access|มอบสิทธิ์เข้าถึงใบงาน=Grant job access|ตั้งเป็นเจ้าของ=Set as owner|เจ้าของใบงาน=Job owner|เจ้าของงาน=Job owner|ได้รับสิทธิ์แก้ไข=Edit access granted|ถังขยะ / กู้คืนเอกสาร=Trash / restore documents|ถังขยะ — กู้คืนเอกสาร=Trash — restore documents|ถังขยะว่างเปล่า=Trash is empty|ไม่มีใบงานที่ถูกลบ=No deleted jobs|ถังขยะ=Trash|การกู้คืน=Recovery|กู้คืนสำเร็จ=Restored|กู้คืน=Restore|ดูและกู้คืนใบงานที่ลบไปแล้ว=View and restore deleted jobs|ย้ายไปถังขยะแล้ว=Moved to trash|ย้ายไปถังขยะ=Move to trash|ไปถังขยะ?=to trash?|ย้ายใบงาน=Move job|ลบใบงาน=Delete job|ลบโน้ตแล้ว=Note deleted|ลบโน้ตนี้?=Delete this note?|ลบโน้ต=Delete note|ลบถาวรแล้ว=Permanently deleted|ลบถาวร=Delete permanently|ลบทั้งหมด=Delete all|ลบรายการนี้=Delete this item|ลบเมื่อ=Deleted on|ลบ=Delete|การลบนี้ไม่สามารถกู้คืนได้=This cannot be undone|โน้ตส่วนตัวของฉัน=My private notes|โน้ตของฉัน=My notes|โน้ตบนใบงาน (แอดมิน)=Job note (admin)|โน้ตใหม่บนใบงาน=New job note|หัวข้อโน้ต=Note title|โน้ต=Note|(เห็นคนเดียว)=(only you)|ปฏิทิน=Calendar|มีใบงาน=Has jobs|ติดตั้งแอปลงหน้าจอโฮม=Install app to Home Screen|เพิ่มลงในหน้าจอโฮม=Add to Home Screen|เพิ่มไปยังหน้าจอโฮม=Add to Home Screen|เพิ่มไปยังหน้าจอหลัก=Add to Home Screen|ติดตั้งแอปไว้แล้ว=App already installed|ติดตั้งแอป=Install app|ติดต่อผู้พัฒนา / ฝ่ายซัพพอร์ต=Contact developer / support|เกิดข้อผิดพลาด=An error occurred|ผิดพลาด=Error|โหลดไม่ได้=Cannot load|เปิดใบงานไม่ได้=Cannot open job|โหลดใบงานไม่ได้=Cannot load job|การเชื่อมต่ออาจช้า กรุณาลองใหม่=Slow connection. Please try again.|ลองอีกครั้ง=Try again|อีกครั้ง=again|ไม่จำกัด=Unlimited|อื่นๆ=Other|เปิด Google Maps=Open Google Maps|ลิงก์ Google Maps=Google Maps link|ดูแผนที่ Google Maps=View on Google Maps|ชื่อบริษัท / ที่อยู่...=Company name / address...|แตะวันที่บนปฏิทินเพื่อเพิ่มโน้ตส่วนตัว=Tap a date on the calendar to add a private note|นัดหมายพรุ่งนี้=Appointment tomorrow|มีงานใหม่จากแอดมิน=New job from admin|แอดมินส่งงานให้คุณ=Admin assigned you a job|แอดมินจะส่งงานให้คุณที่นี่=Admin will assign jobs to you here|พิมพ์เมื่อ=Printed on|'
+'มกราคม=January|กุมภาพันธ์=February|มีนาคม=March|เมษายน=April|พฤษภาคม=May|มิถุนายน=June|กรกฎาคม=July|สิงหาคม=August|กันยายน=September|ตุลาคม=October|พฤศจิกายน=November|ธันวาคม=December|ม.ค.=Jan|ก.พ.=Feb|มี.ค.=Mar|เม.ย.=Apr|พ.ค.=May|มิ.ย.=Jun|ก.ค.=Jul|ส.ค.=Aug|ก.ย.=Sep|ต.ค.=Oct|พ.ย.=Nov|ธ.ค.=Dec|พ.ศ.=CE|โทร.=Tel.|น.=').split('|').reduce(function(o,p){var i=p.indexOf('=');if(i>0)o[p.slice(0,i)]=p.slice(i+1);return o},{});
var keys=Object.keys(D).sort(function(a,b){return b.length-a.length}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});
var RX=new RegExp(keys.join('|'),'g'),TH=/[ก-๙]/;
var MON='(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
function tr(s){
 if(!TH.test(s))return s;
 s=s.replace(RX,function(m){return D[m]});
 return s.replace(new RegExp(MON+' (25\\d\\d)','g'),function(m,a,y){return a+' '+(y-543)}).replace(/(\d)\s+(?=[A-Za-z])/g,'$1 ');
}
function walk(n){
 if(n.nodeType===3){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName))return;
 if(n.placeholder)n.placeholder=tr(n.placeholder);
 if(n.title)n.title=tr(n.title);
 for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
}
function langUI(){
 document.querySelectorAll('[data-kl]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-kl')===pref)});
 if($('pg-settings'))return;
 var s=document.createElement('select');
 s.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:8px;z-index:50;padding:3px 6px;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.85);font-size:12px;opacity:.9';
 s.innerHTML='<option value="">🌐 Auto</option><option value="th">ไทย</option><option value="en">EN</option>';
 s.value=pref;s.onchange=function(){kxSetLang(s.value)};document.body.appendChild(s);
}

/* ---------- รูปโปรไฟล์ (เก็บที่ profiles.avatar_url ทุกคนเห็น) ---------- */
window.kxAvatar=function(){
 var av=$('profAv'),h=$('profHeader');if(!av||typeof CP==='undefined'||!CP)return;
 if(CP.avatar_url){av.textContent='';av.style.background='url('+CP.avatar_url+') center/cover'}
 var del=$('kxAvDel');if(del)del.style.display=CP.avatar_url?'':'none';
 if($('kxAvBtn'))return;
 h.style.position='relative';
 var l=document.createElement('label');l.id='kxAvBtn';l.className='kx-cam';l.innerHTML='📷 '+T('เปลี่ยนรูป','Change photo')+'<input type="file" accept="image/*" hidden>';
 h.appendChild(l);
 var d=document.createElement('button');d.id='kxAvDel';d.type='button';d.className='kx-cam';d.style.top='44px';d.style.border='0';d.style.display=CP.avatar_url?'':'none';d.textContent='🗑 '+T('ล้างรูป','Remove photo');
 h.appendChild(d);
 d.onclick=async function(){
  if(!confirm(T('ล้างรูปโปรไฟล์และกลับไปใช้ตัวอักษรเดิม?','Remove your photo and go back to the initial?')))return;
  try{var r=await sb.from('profiles').update({avatar_url:null}).eq('id',CU.id);if(r.error)throw r.error;
   CP.avatar_url=null;av.style.background='';loadSettingsProf();d.style.display='none';toast(T('ล้างรูปโปรไฟล์แล้ว','Photo removed'),'ok')}
  catch(e){toast(T('ล้างรูปไม่สำเร็จ','Could not remove photo'),'err')}
 };
 l.querySelector('input').onchange=function(){
  var f=this.files[0];if(!f)return;var img=new Image();
  img.onload=async function(){
   var c=document.createElement('canvas'),z=256,m=Math.min(img.width,img.height);c.width=c.height=z;
   c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,z,z);
   var url=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(img.src);
   try{var r=await sb.from('profiles').update({avatar_url:url}).eq('id',CU.id);if(r.error)throw r.error;
    CP.avatar_url=url;kxAvatar();toast(T('เปลี่ยนรูปโปรไฟล์แล้ว','Profile photo updated'),'ok')}
   catch(e){toast(T('บันทึกไม่สำเร็จ — ต้องเพิ่มคอลัมน์ avatar_url ในตาราง profiles','Save failed — add an avatar_url column to profiles'),'err')}
  };
  img.src=URL.createObjectURL(f);
 };
};

/* ---------- คะแนนในการ์ดใบงาน ---------- */
window.kxRate=function(j){
 var k=j&&j.cust_rating;
 return window.ADV_RS&&ADV_RS[k]?'<div class="ci">⭐ <b>'+ADV_RS[k]+' '+ADV_RL[k]+'</b></div>':'<div class="ci" style="opacity:.55">⭐ <b style="font-weight:600">ยังไม่ประเมิน</b></div>';
};

/* ---------- หน้าเลือกข้อมูลรายงาน ---------- */
function exportUI(){
 if(!$('exportAdvMo'))return;
 var from=$('advFrom'),to=$('advTo'),cur=new Date(),picking=false;
 $('advMonths').parentNode.style.display='none';
 var sec=from.closest('.adv-sec');from.parentNode.style.display='none';
 var cal=document.createElement('div');sec.appendChild(cal);
 var iso=function(y,m,d){return y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0')};
 function draw(){
  var y=cur.getFullYear(),m=cur.getMonth(),a=from.value,b=to.value,has={};
  jobs.forEach(function(j){has[String(advDate(j)).slice(0,10)]=1});
  var h='<div class="kx-nav"><button type="button" data-n="-1">‹</button><b>'+cur.toLocaleDateString(lang==='en'?'en-GB':'th-TH',{month:'long',year:'numeric'})+'</b><button type="button" data-n="1">›</button></div><div class="kx-grid">';
  T('อา จ อ พ พฤ ศ ส','Su Mo Tu We Th Fr Sa').split(' ').forEach(function(w){h+='<small>'+w+'</small>'});
  for(var i=new Date(y,m,1).getDay();i>0;i--)h+='<span></span>';
  for(var d=1,n=new Date(y,m+1,0).getDate();d<=n;d++){var k=iso(y,m,d);h+='<button type="button" data-d="'+k+'" class="'+(a&&k>=a&&k<=b?'on ':'')+(has[k]?'has':'')+'">'+d+'</button>'}
  h+='</div><div class="kx-nav"><button type="button" data-a="month">'+T('ทั้งเดือนนี้','Whole month')+'</button><button type="button" data-a="all">'+T('ทั้งหมด','All')+'</button></div><div style="text-align:center;font-size:12px">'+(a?a+' – '+b:T('ทุกวันที่ (แตะวันเริ่ม แล้วแตะวันสิ้นสุด)','All dates (tap start, then end)'))+'</div>';
  cal.innerHTML=h;
 }
 cal.onclick=function(e){
  var t=e.target.closest('button');if(!t)return;var s=t.dataset,y=cur.getFullYear(),m=cur.getMonth();
  if(s.n)cur=new Date(y,m+Number(s.n),1);
  else if(s.d){if(picking){if(s.d<from.value)from.value=s.d;else to.value=s.d}else from.value=to.value=s.d;picking=!picking}
  else{picking=false;if(s.a==='month'){from.value=iso(y,m,1);to.value=iso(y,m,new Date(y,m+1,0).getDate())}else from.value=to.value=''}
  draw();advUpdate();
 };
 ['advTechs','advStatus','advRating'].forEach(function(id){
  var l=$(id).parentNode.querySelector('.adv-l'),b=document.createElement('a');b.textContent=T('ทั้งหมด','All');b.style.cssText='margin-left:auto;margin-right:10px';
  b.onclick=function(){$(id).querySelectorAll('.adv-chip:not(.on)').forEach(function(c){c.click()})};
  l.insertBefore(b,l.querySelector('a'));
 });
 var cl=$('advCompCnt').parentNode.querySelector('a');cl.textContent=T('ทั้งหมด','All');
 var render=window.advRenderComp;
 window.advRenderComp=function(){
  render();var q=$('advCompQ').value.trim(),box=$('advCompBox');
  if(!q){box.querySelectorAll('.adv-crow').forEach(function(r){if(!r.querySelector('input').checked)r.remove()});
   var none=box.querySelector('.adv-none');if(none)none.remove()}
  box.style.display=box.children.length?'':'none';
  $('advCompQ').placeholder='🔍 '+T('พิมพ์ชื่อลูกค้าเพื่อค้นหา','Type a customer name to search');
  if(!ADV.comp.size)$('advCompCnt').textContent='';
 };
 $('exportAdvMo').addEventListener('click',function(e){if(e.target===this)closeAdvExport()});
 var open=window.openAdvExport;
 window.openAdvExport=function(){open();picking=false;cur=new Date();draw()};
 var win=document.createElement('div');win.className='kx-win';
 win.innerHTML='<div class="kx-bar"><button type="button">‹ '+T('กลับ','Back')+'</button></div><div class="kx-body"></div>';
 document.body.appendChild(win);win.lastChild.appendChild($('advPreview'));
 var preview=window.advPreview;
 window.advPreview=function(){preview();if(!win.classList.contains('open')){win.classList.add('open');history.pushState({kx:1},'')}win.scrollTop=0};
 win.querySelector('button').onclick=function(){history.back()};
 addEventListener('popstate',function(){win.classList.remove('open')});
}

/* ---------- สไตล์ ---------- */
function style(){
 var G='linear-gradient(90deg,#0e1c36 0%,#427aa1 60%,#427aa1 100%)';
 var c='.mo{padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px))!important}.mo .mt{position:sticky;top:-20px;z-index:5;margin:-20px -20px 12px;padding:16px 20px 10px;background:#fffaff;border-radius:20px 20px 0 0}.mo .mt .mclose{min-width:40px;min-height:40px}[data-theme="dark"] .mo .mt{background:inherit}.mo .mb{max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}'
 +'#advTechs,#advCompBox,#advCols{max-height:130px;overflow-y:auto}'
 +'.kx-nav{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 0}.kx-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}'
 +'.kx-nav button,.kx-grid button,.kx-bar button{border:0;border-radius:8px;padding:8px 4px;min-width:34px;background:#eef2ff;color:#1a3a6e;font-weight:700}'
 +'.kx-grid button.has{box-shadow:inset 0 -3px #f59e0b}.kx-grid button.on{background:#1a3a6e;color:#fff}'
 +'.kx-win{display:none;position:fixed;inset:0;z-index:1200;overflow-y:auto;background:#fff;color:#1a1a2e}.kx-win.open{display:block}[data-theme="dark"] .kx-win{background:#0f172a;color:#e2e8f0}'
 +'.kx-bar{position:sticky;top:0;z-index:1;background:'+G+';padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top,0px))}.kx-body{padding:14px;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}'
 +'.kx-cam{position:absolute;right:10px;top:10px;background:rgba(14,28,54,.75);color:#fff;border-radius:8px;padding:6px 10px;font-size:12px;cursor:pointer}';
 if($('pg-jobs'))c+='html{background-color:#2c5272}body::before{content:"";position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);background-color:#2c5272;background-image:'+G+';z-index:2000;pointer-events:none}.topbar{background-color:#2c5272!important;background-image:'+G+'!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
 var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
}

document.querySelectorAll('meta[name=theme-color]').forEach(function(m){m.content='#2c5272'});
style();exportUI();langUI();
if(lang==='en'){
 document.documentElement.lang='en';
 var al=window.alert,cf=window.confirm;window.alert=function(m){return al(tr(String(m)))};window.confirm=function(m){return cf(tr(String(m)))};
 document.title=tr(document.title);walk(document.body);
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)})}).observe(document.body,{subtree:true,childList:true,characterData:true});
}
})();
