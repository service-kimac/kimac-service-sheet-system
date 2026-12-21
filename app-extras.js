(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var saved=function(k){try{return localStorage.getItem(k)}catch(e){return null}};
var lang=saved('klang')||((navigator.language||'th').indexOf('th')===0?'th':'en');
var T=function(th,en){return lang==='en'?en:th};

/* ---------- สองภาษา ---------- */
var D={};
('บันทึกงานบริการคีแมค=KIMAC Service Records|สถานะ=Status|ทุกสถานะ=All statuses|กำลังดำเนินการ=In progress|เสร็จสิ้น=Completed|อนุมัติแล้ว=Approved|ช่างผู้รับผิดชอบ=Technician|ทุกคน=Everyone|ตั้งแต่วันที่=From date|ถึงวันที่=To date|ล้างทั้งหมด=Clear all|กรองผลลัพธ์=Apply filter|กำลังโหลด...=Loading...|โหลดใหม่=Reload|กลับ=Back|ปฏิทิน=Calendar|มีใบงาน=Has jobs|งานแอดมินส่ง=Assigned by admin|โน้ตของฉัน=My notes|งานวันนี้=Today’s jobs|งานของฉัน=My jobs|รายงานยอด=Summary report|กรองช่วงเวลา=Date range|ตั้งแต่=From|เดือนนี้=This month|3 เดือน=3 months|6 เดือน=6 months|ปีนี้=This year|ทั้งหมด=All|ใบงานทั้งหมด=All jobs|รายได้รวม (฿)=Total revenue (฿)|รายได้เดือนนี้ (฿)=Revenue this month (฿)|เฉลี่ยต่อเดือน (฿)=Monthly average (฿)|สัดส่วนสถานะใบงาน=Jobs by status|ใบงานรายช่าง=Jobs by technician|รายได้รายช่าง (฿)=Revenue by technician (฿)|ทีมงานทั้งหมด=All team members|ใบงาน=Jobs|ส่งงานให้ช่าง=Assign job|ช่างที่รับงาน=Assigned technicians|วันที่ออกงาน=Job date|เวลา=Time|สถานที่=Location|หมายเหตุ / รายละเอียดงาน=Notes / job details|ประวัติการส่งงาน=Assignment history|ข้อมูลส่วนตัว=Personal info|แก้ไขโปรไฟล์=Edit profile|เปลี่ยนรหัสผ่าน=Change password|การแจ้งเตือน=Notifications|ธีมแอป=Theme|สว่าง=Light|มืด=Dark|อัตโนมัติ=Auto|รายงาน=Reports|ข้อมูล=Data|จัดการงาน (Admin)=Admin tools|ประวัติแจ้งเตือน=Notification history|การกู้คืน=Recovery|เกี่ยวกับ=About|ผู้พัฒนาระบบ=Developer|อัปเดตล่าสุด=Last updated|ลิขสิทธิ์=Copyright|ติดตั้งแอปลงหน้าจอโฮม=Add to Home Screen|สลับบัญชี=Switch account|ออกจากระบบ=Sign out|ประวัติใบงาน=Job history|ส่งงาน=Assign|สร้างใหม่=New|ทีมงาน=Team|ตั้งค่า=Settings|ยกเลิก=Cancel|ลบใบงาน=Delete job|ลบถาวร=Delete permanently|ช่วงวันที่=Date range|เลือกรูปแบบไฟล์=Choose file format|ประเภทรายงาน=Report type|รายการใบงาน=Job list|รายงานคะแนนประเมิน=Rating report|ลูกค้า=Customer|สถานะงาน=Job status|ผลประเมินจากลูกค้า=Customer rating|ยอดเงิน (฿)=Amount (฿)|เลขใบงาน=Job number|หัวข้อที่ต้องการในไฟล์=Columns in file|เลือกทั้งหมด=Select all|ดูรายงาน=View report|ค้นหา บริษัท / เลขใบงาน / ช่าง...=Search company / job no. / technician...|เข้าสู่ระบบ=Sign in|สมัครสมาชิก=Register|รหัสผ่าน=Password|อีเมล=Email|ลืมรหัสผ่าน?=Forgot password?|ชื่อ-นามสกุล=Full name|ตำแหน่ง=Position|เบอร์โทร=Phone|บันทึก=Save|วันที่=Date|วันที่บริการ=Service date|วันที่ซื้อ=Purchase date').split('|').forEach(function(p){var i=p.indexOf('=');D[p.slice(0,i)]=p.slice(i+1)});
function tr(s){var m=s.match(/^([^ก-๙A-Za-z0-9]*)([\s\S]*?)([\s:]*)$/);return m&&Object.prototype.hasOwnProperty.call(D,m[2])?m[1]+D[m[2]]+m[3]:s}
function walk(n){
 if(n.nodeType===3){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName))return;
 if(n.placeholder)n.placeholder=tr(n.placeholder);
 n.childNodes.forEach(walk);
}
function langBtn(){
 var host=$('pg-settings')||(/login/.test(location.pathname)&&document.body);if(!host)return;
 var s=document.createElement('select');
 s.style.cssText='display:block;margin:12px auto;padding:10px 14px;border-radius:10px;font-size:16px';
 s.innerHTML='<option value="">🌐 ตามอุปกรณ์ / Device</option><option value="th">ไทย</option><option value="en">English</option>';
 s.value=saved('klang')||'';
 s.onchange=function(){try{s.value?localStorage.setItem('klang',s.value):localStorage.removeItem('klang')}catch(e){}location.reload()};
 host.appendChild(s);
}

/* ---------- ภาพปกโปรไฟล์ (เก็บในเครื่อง) ---------- */
function cover(){
 var h=$('profHeader');if(!h)return;
 var key=function(){return 'kcover:'+(($('profEmail')||{}).textContent||'').trim()};
 var box=document.createElement('div');box.className='kx-cover';
 box.innerHTML='<label>📷 '+T('เปลี่ยนภาพปก','Change cover')+'<input type="file" accept="image/*" hidden></label>';
 h.parentNode.insertBefore(box,h);
 var show=function(){var v=saved(key());box.style.backgroundImage=v?'url('+v+')':''};
 show();new MutationObserver(show).observe(h,{subtree:true,childList:true,characterData:true});
 box.querySelector('input').onchange=function(){
  var f=this.files[0];if(!f)return;var img=new Image();
  img.onload=function(){var w=Math.min(1000,img.width),c=document.createElement('canvas');c.width=w;c.height=img.height*w/img.width;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   try{localStorage.setItem(key(),c.toDataURL('image/jpeg',.8));show()}catch(e){alert(T('พื้นที่เก็บข้อมูลเต็ม','Storage is full'))}URL.revokeObjectURL(img.src)};
  img.src=URL.createObjectURL(f);
 };
}

/* ---------- หน้าเลือกข้อมูลรายงาน ---------- */
function exportUI(){
 if(!$('exportAdvMo'))return;
 var from=$('advFrom'),to=$('advTo'),cur=new Date(),picking=false;
 $('advMonths').parentNode.style.display='none';
 var sec=from.closest('.adv-sec');from.parentNode.style.display='none';
 var cal=document.createElement('div');sec.appendChild(cal);
 var iso=function(y,m,d){return y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0')};
 function draw(){
  var y=cur.getFullYear(),m=cur.getMonth(),a=from.value,b=to.value,loc=lang==='en'?'en-GB':'th-TH';
  var has={};jobs.forEach(function(j){has[String(advDate(j)).slice(0,10)]=1});
  var h='<div class="kx-nav"><button type="button" data-n="-1">‹</button><b>'+cur.toLocaleDateString(loc,{month:'long',year:'numeric'})+'</b><button type="button" data-n="1">›</button></div><div class="kx-grid">';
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
  var l=$(id).parentNode.querySelector('.adv-l'),b=document.createElement('a');b.textContent=T('ทั้งหมด','All');b.style.marginLeft='auto';b.style.marginRight='10px';
  b.onclick=function(){$(id).querySelectorAll('.adv-chip:not(.on)').forEach(function(c){c.click()})};
  l.insertBefore(b,l.querySelector('a'));
 });
 $('advCompCnt').parentNode.querySelector('a').textContent=T('ทั้งหมด','All');
 var render=window.advRenderComp;
 window.advRenderComp=function(){
  render();var q=$('advCompQ').value.trim(),box=$('advCompBox');
  if(!q){box.querySelectorAll('.adv-crow').forEach(function(r){if(!r.querySelector('input').checked)r.remove()});
   var none=box.querySelector('.adv-none');if(none)none.remove();
   if(!box.children.length)box.innerHTML='<span class="adv-none">'+T('พิมพ์คำค้นเพื่อแสดงรายชื่อ','Type to search customers')+'</span>'}
 };
 var open=window.openAdvExport;
 window.openAdvExport=function(){open();picking=false;cur=new Date();draw()};

 /* รายงานเปิดเป็นหน้าต่างซ้อน กดกลับได้ */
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
 var c='#exportAdvMo .mb,.mo .mb{max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px - env(safe-area-inset-top) - env(safe-area-inset-bottom));overflow-y:auto;overscroll-behavior:contain}'
 +'#advTechs,#advCompBox,#advCols{max-height:130px;overflow-y:auto}'
 +'.kx-nav{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 0}.kx-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;text-align:center}'
 +'.kx-nav button,.kx-grid button,.kx-bar button{border:0;border-radius:8px;padding:8px 4px;min-width:34px;background:#eef2ff;color:#1a3a6e;font-weight:700}'
 +'.kx-grid button.has{box-shadow:inset 0 -3px #f59e0b}.kx-grid button.on{background:#1a3a6e;color:#fff}'
 +'.kx-win{display:none;position:fixed;inset:0;z-index:1200;overflow-y:auto;background:#fff;color:#1a1a2e}.kx-win.open{display:block}[data-theme="dark"] .kx-win{background:#0f172a;color:#e2e8f0}'
 +'.kx-bar{position:sticky;top:0;z-index:1;background:#0e1c36;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top))}.kx-body{padding:14px;padding-bottom:calc(20px + env(safe-area-inset-bottom))}'
 +'.kx-cover{height:120px;border-radius:14px;margin-bottom:8px;background:linear-gradient(135deg,#1a3a6e,#427aa1) center/cover;display:flex;align-items:flex-end;justify-content:flex-end;padding:8px}.kx-cover label{background:rgba(0,0,0,.6);color:#fff;border-radius:8px;padding:6px 10px;font-size:12px;cursor:pointer}';
 /* แถบบนสีทึบ ไม่เบลอ (iOS) */
 if($('pg-jobs'))c+='html{background-color:#0e1c36}body::before{content:"";position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);background:#0e1c36;z-index:998}.topbar{background:#0e1c36!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
 var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
}

style();exportUI();cover();langBtn();
if(lang==='en'){document.documentElement.lang='en';walk(document.body);
 new MutationObserver(function(ms){ms.forEach(function(m){m.type==='characterData'?walk(m.target):m.addedNodes.forEach(walk)})}).observe(document.body,{subtree:true,childList:true,characterData:true})}
})();
