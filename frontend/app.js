'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LETTERS=['A','B','C','D'];
const paths={home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',book:'<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0 0 4h13" transform="translate(0 -1)"/><path d="M8 7h7m-7 4h5"/>',exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6m-6 4h6m-6 4h3"/>',chart:'<path d="M4 3v17h17M8 15v-4m5 4V7m5 8V4"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',left:'<path d="M20 12H5m6-6-6 6 6 6"/>',upRight:'<path d="M6 18 18 6M8 6h10v10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',check:'<path d="m5 12 4 4L19 6"/>',circleCheck:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',flag:'<path d="M5 21V3m0 1c6-5 8 5 14 0v11c-6 5-8-5-14 0"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',file:'<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',edit:'<path d="m14 5 5 5M4 20l1-5L16 4l4 4L9 19z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/>',trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',alert:'<path d="M12 3 2 20h20zM12 9v5m0 3h.01"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',spark:'<path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',chevron:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',rocket:'<path d="M8 16 4 20l1-6 3-3C10 5 14 3 21 3c0 7-2 11-8 13l-3 3-2 1z"/><circle cx="15" cy="9" r="2"/>',refresh:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>'};
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.file}</svg>`;
const subjects=[{id:'math',name:'Mathematics',short:'MATH',color:'var(--lav)',desc:'Patterns, logic & problem solving',code:'01'},{id:'science',name:'Natural Science',short:'SCI',color:'var(--green)',desc:'Explore how the world works',code:'02'},{id:'english',name:'English',short:'ENG',color:'var(--mustard)',desc:'Language, reading & expression',code:'03'}];
const subject=id=>subjects.find(s=>s.id===id)||subjects[0];
const initialExams = STUDYROOM_EXAMS;
const materialTemplate=(title,kicker,body,color)=>`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px/1.6 Arial,sans-serif;color:#1c1c1b;background:#f8f7f2;margin:0;padding:34px}h1{font-size:34px;line-height:1.1;letter-spacing:-1.5px;margin:8px 0 14px}h2{font-size:20px}small{font-weight:bold;letter-spacing:1.5px}section{background:${color};border:1.5px solid #1c1c1b;border-radius:7px;padding:20px;margin:20px 0;box-shadow:3px 3px 0 #1c1c1b}p{max-width:65ch}</style><small>${kicker}</small><h1>${title}</h1>${body}</html>`;
const initialMaterials=[{id:'mat-01',title:'Understanding fractions',subject:'math',description:'A short illustrated lesson on equivalent fractions.',status:'published',html:materialTemplate('Understanding fractions','MATHEMATICS / LESSON 01','<p>A fraction represents a part of a whole. The numerator tells us how many parts we have, and the denominator tells us how many equal parts the whole is divided into.</p><section><h2>1/2 = 2/4 = 4/8</h2><p>Multiply or divide the numerator and denominator by the same nonzero number to find an equivalent fraction.</p></section><h2>Try it</h2><p>Find two fractions equivalent to 3/5.</p><details><summary>Show answer</summary>6/10 and 9/15 are examples.</details>','#d9cdf5')},{id:'mat-02',title:'Inside the cell',subject:'science',description:'Explore the main structures of animal and plant cells.',status:'published',html:materialTemplate('Inside the cell','NATURAL SCIENCE / LESSON 01','<p>All living organisms are made of cells. Different cell structures work together to keep the cell alive.</p><section><h2>Three key structures</h2><ul><li><b>Nucleus:</b> controls cell activities.</li><li><b>Cell membrane:</b> controls what enters and leaves.</li><li><b>Cytoplasm:</b> where many chemical reactions occur.</li></ul></section><h2>Plant cells</h2><p>Plant cells also usually have a cell wall, a large vacuole and, in photosynthetic cells, chloroplasts.</p>','#c5d9bc')},{id:'mat-03',title:'Finding the main idea',subject:'english',description:'Build close-reading skills with a short practice passage.',status:'published',html:materialTemplate('Finding the main idea','ENGLISH / LESSON 01','<p>The main idea is what a paragraph is mostly about. Supporting details explain or illustrate that idea.</p><section><h2>Read the paragraph</h2><p>Our school garden grows herbs, tomatoes and flowers. Students water the plants each morning, and teachers use the garden to explain plant growth. The garden makes learning practical and enjoyable.</p></section><details><summary>What is the main idea?</summary>The school garden helps students learn through practical experience.</details>','#f0c34e')}];
const clone=x=>JSON.parse(JSON.stringify(x));
const STORAGE='studyroom-sheet-v1';
let storageOkay=true;
function load(){try{const raw=localStorage.getItem(STORAGE);if(raw){let x=JSON.parse(raw);if(x.version===1&&Array.isArray(x.results))return x;}}catch(err){storageOkay=false;}return {version:1,results:[],attempts:{},viewedLessons:{}};}
const state = load();
state.exams = initialExams;
state.materials = initialMaterials;
state.attempts ??= {};
state.viewedLessons ??= {};
Object.defineProperties(state, {
  attempt: {
    get: () => studentSession ? state.attempts[currentStudent()] : null,
    set: (attempt) => {
      if (!studentSession) return;
      const key = currentStudent();
      if (attempt) state.attempts[key] = attempt;
      else delete state.attempts[key];
    },
  },
  read: {
    get: () => studentSession ? (state.viewedLessons[currentStudent()] ??= []) : [],
  },
});
let role='student',page='dashboard',filter='all',query='',resultId=null,reviewId=null,mobileOpen=false,modal=null,returnFocus=null;

let entryMode='grades', selectedGrade=null, signInRole='student', studentSession=null, signedInAccount=null;
const gradeBands=[{label:'Primary school',range:'Grades 1–5',color:'var(--lav)',grades:[1,2,3,4,5]},{label:'Lower secondary',range:'Grades 6–9',color:'var(--mustard)',grades:[6,7,8,9]},{label:'Upper secondary',range:'Grades 10–12',color:'var(--green)',grades:[10,11,12]}];
const gradeBand=n=>gradeBands.find(b=>b.grades.includes(n));
const demoPassword = 'studyroom';
const demoAccounts = STUDYROOM_ACCOUNTS;
const availableGrades = new Set(demoAccounts.filter(account => account.role === 'student').map(account => account.grade));
const roleLabels = {student: 'Student', teacher: 'Teacher', admin: 'Admin'};
const accountsForSignIn = () => demoAccounts.filter(account =>
  account.role === signInRole && (signInRole !== 'student' || account.grade === selectedGrade));
const lessonId = 'grade-4-math-25';
{
  state.materials = [{
    id: lessonId,
    title: 'Tìm hai số biết tổng và hiệu',
    subject: 'math',
    grade: 4,
    description: 'Toán lớp 4 · Bài 25',
    status: 'published',
  }, ...state.materials];
}
paths.logout='<path d="M10 17l5-5-5-5m5 5H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>';
paths.eyeOff='<path d="m3 3 18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2a10 10 0 0 1 2.1-.2c6 0 10 7 10 7a15 15 0 0 1-3 3.7M6.4 6.4C3.5 8.5 2 12 2 12s4 7 10 7a10 10 0 0 0 4.7-1.2"/>';
function entryArt(){return `<svg viewBox="0 0 610 290" role="img" aria-label="Geometric illustration of a notebook, ruler, pencil, and mathematics symbols" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="entry-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#1c1c1b" stroke-opacity=".10" stroke-width="1"/></pattern><pattern id="entry-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1c1c1b" opacity=".4"/></pattern></defs><rect width="610" height="290" fill="url(#entry-grid)"/><g stroke="#1c1c1b" stroke-width="1.7" stroke-linejoin="round"><circle cx="529" cy="58" r="29" fill="#f0c34e"/><path d="M529 40v36m-18-18h36m-31-13 26 26m0-26-26 26" fill="none"/><path d="M34 202h86v59H34z" fill="url(#entry-dots)" stroke="none"/><path d="M56 70h53v53H56z" fill="#c5d9bc" transform="rotate(-11 82 96)"/><path d="m61 102 38-10M79 80l10 38" stroke-width="2.5"/><path d="M496 224h75v30h-75z" fill="#fffefa"/><path d="M502 224v10m10-10v6m10-6v10m10-10v6m10-6v10m10-10v6m10-6v10" fill="none"/><g transform="translate(144 23) rotate(-9 120 115)"><rect x="8" y="8" width="232" height="231" rx="6" fill="#1c1c1b"/><rect width="232" height="231" rx="6" fill="#fffefa"/><path d="M31 0v231"/><path d="M0 0h31v231H0z" fill="#c5d9bc"/><g fill="#1c1c1b" stroke="none"><circle cx="15" cy="35" r="4"/><circle cx="15" cy="75" r="4"/><circle cx="15" cy="115" r="4"/><circle cx="15" cy="155" r="4"/><circle cx="15" cy="195" r="4"/></g><g stroke-width="3" fill="none"><path d="M-7 35h22M-7 75h22M-7 115h22M-7 155h22M-7 195h22"/></g><text x="48" y="30" fill="#1c1c1b" stroke="none" font-size="9" font-weight="bold" letter-spacing="2" font-family="Arial">FIELD NOTES / 01</text><path d="M47 42h167M47 104h167M47 156h167M47 211h167" stroke="#d7d5ca"/><text x="48" y="93" font-family="Arial" font-size="41" font-weight="900" stroke="none" fill="#1c1c1b" letter-spacing="-2">A + B</text><g transform="translate(49 119)"><rect width="43" height="27" fill="#d9cdf5"/><path d="M21.5 0v27"/><rect x="55" width="43" height="27" fill="#f0c34e"/><path d="M76.5 0v27M55 13.5h43"/><rect x="110" width="43" height="27" fill="#c5d9bc"/><path d="M131.5 0v27M110 13.5h43"/></g><path d="M53 179h74m-74 10h109m-109 10h62" stroke="#1c1c1b" stroke-opacity=".42" stroke-width="1.2"/><circle cx="188" cy="184" r="20" fill="#f0c34e"/><path d="m178 184 7 7 12-14" fill="none" stroke-width="3"/></g><g transform="translate(371 68) rotate(12 62 72)"><rect x="5" y="5" width="127" height="153" rx="5" fill="#1c1c1b"/><rect width="127" height="153" rx="5" fill="#f0c34e"/><path d="M0 28h127"/><text x="12" y="18" fill="#1c1c1b" stroke="none" font-size="9" font-family="Arial" font-weight="bold" letter-spacing="1.7">PRACTICE / 02</text><path d="M16 113 64 45l47 68z" fill="#fffefa"/><path d="M64 45v68M40 79h48" stroke-dasharray="3 4"/><path d="M16 128h94"/><text x="16" y="142" font-size="10" font-family="Arial" font-weight="bold" stroke="none" fill="#1c1c1b">THINK. TRY. REPEAT.</text></g><g transform="translate(107 194) rotate(-24)"><path d="M0 0h148v13H0L-17 6.5z" fill="#fffefa"/><path d="M0 0h129v13H0z" fill="#f0c34e"/><path d="M0 6.5h129"/><path d="M129 0h19v13h-19z" fill="#c5d9bc"/><path d="m-17 6.5 6-2.5v5z" fill="#1c1c1b"/></g><g fill="#1c1c1b" stroke="none"><text x="24" y="35" font-family="Arial" font-size="10" font-weight="bold" letter-spacing="2">FIG. 01</text><text x="522" y="279" font-family="Arial" font-size="9" font-weight="bold" letter-spacing="1.4">SR / 01</text></g><path d="m110 151 4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#fffefa"/><path d="M565 133v21m-10-11h20" stroke-width="2.2"/></g></svg>`;}
function gradeOptions(){return gradeBands.map(b=>`<fieldset class="grade-group" style="--grade-color:${b.color}"><legend><span><span class="grade-color" style="background:${b.color}"></span>${b.label}</span><small>${b.range}</small></legend><div class="grade-list">${b.grades.map(g=>`<label class="grade-option ${selectedGrade===g?'selected':''} ${availableGrades.has(g)?'':'unavailable'}"><input type="radio" name="entry-grade" value="${g}" aria-label="Grade ${g}" ${selectedGrade===g?'checked':''} ${availableGrades.has(g)?'':'disabled'}><strong>${String(g).padStart(2,'0')}</strong><span class="grade-word">Grade</span><span class="grade-check">${icon('check')}</span></label>`).join('')}</div></fieldset>`).join('');}
function entryLogin(){const student=signInRole==='student', label=roleLabels[signInRole], b=gradeBand(selectedGrade);return `<h2>${student?'Welcome to your classroom.':label+' sign in'}</h2><p class="entry-panel-description">Use a demo account to open this workspace.</p>${student?`<div class="entry-grade-summary" style="--grade-color:${b.color}"><div class="entry-grade-number">${String(selectedGrade).padStart(2,'0')}</div><div><strong>Grade ${selectedGrade}</strong><small>${b.label}</small></div><button type="button" class="btn btn-sm" data-action="entry-back">Change</button></div>`:''}<form class="entry-form" id="entry-form" novalidate><div class="entry-field"><label for="entry-account">${label} account</label><div class="entry-inputwrap"><input id="entry-account" name="username" type="text" placeholder="Enter your account" autocomplete="username" required maxlength="100" spellcheck="false" autocapitalize="none" aria-describedby="entry-account-error"></div><span class="entry-error" id="entry-account-error" aria-live="polite"></span></div><div class="entry-field"><label for="entry-password">Password</label><div class="entry-inputwrap"><input id="entry-password" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required maxlength="100" aria-describedby="entry-password-error"><button type="button" class="entry-password-toggle" data-action="entry-password" aria-label="Show password" aria-pressed="false">${icon('eye')}</button></div><span class="entry-error" id="entry-password-error" aria-live="polite"></span></div><div class="entry-error-banner" id="entry-auth-error" role="alert" hidden>${icon('alert')}<span>Check the account, password and selected workspace.</span></div><button type="submit" class="btn btn-dark entry-continue">Sign in to ${student?'Grade '+selectedGrade:label+' workspace'}${icon('arrow')}</button></form>${accountsForSignIn().map(({account}) => `<div class="entry-demo"><div><strong>${account}</strong><p>Password: <b>${demoPassword}</b></p></div><button class="btn btn-sm btn-yellow" data-action="entry-demo" data-id="${account}" type="button">Use ${account}</button></div>`).join('')}<div class="entry-back"><button type="button" class="text-link" data-action="entry-back">${icon('left')} Back to grade selection</button></div>`;}
function renderEntry(focus=false){const isLogin=entryMode==='login';$('#app').innerHTML=`<div class="entry"><header class="entry-header"><div class="brand" aria-label="Studyroom"><span class="brandmark" aria-hidden="true"><span></span><span></span><span></span><span></span></span><span>studyroom<span style="color:#7663a4">.</span><small>Learning, by doing.</small></span></div><div class="entry-header-right"><span class="entry-campus">School learning portal</span><button type="button" class="btn" data-action="entry-teacher">${icon('edit')} Teacher sign in ${icon('upRight')}</button><button type="button" class="btn btn-dark" data-action="entry-admin">${icon('flag')} Admin sign in</button></div></header><main class="entry-main" id="main" tabindex="-1"><section class="entry-intro" aria-label="Welcome to Studyroom"><div class="entry-kicker"><span class="dot"></span><span class="eyebrow">Your school. Your learning space.</span></div><h1>Small steps.<br> <span class="entry-underline">Big things.</span></h1><p>Everything you need to learn, practise and make progress. Pick your grade to enter your classroom.</p><div class="entry-art">${entryArt()}<div class="entry-art-label"><span>Learn by doing.</span><span><i class="tiny-square"></i> One step at a time</span></div></div></section><section class="entry-panel" aria-label="${roleLabels[signInRole]} sign in"><div class="entry-panel-top"><div class="entry-steps" aria-label="Sign in progress" ${signInRole!=='student'?'hidden':''}><span class="entry-step ${isLogin?'done':'current'}" ${!isLogin?'aria-current="step"':''}><b>${isLogin?icon('check'):'01'}</b> Grade</span><span class="entry-step-line"></span><span class="entry-step ${isLogin?'current':''}" ${isLogin?'aria-current="step"':''}><b>02</b> Sign in</span></div><span class="eyebrow">${roleLabels[signInRole]} access</span></div><div class="entry-panel-body">${isLogin?entryLogin():`<h2>Choose your grade.</h2><p class="entry-panel-description">Demo accounts are available for Grades 4 and 6.</p><div class="grade-groups" role="group" aria-label="Select your school grade">${gradeOptions()}</div><button type="button" class="btn btn-dark entry-continue" data-action="entry-next" ${selectedGrade===null?'disabled':''}><span id="entry-continue-text">${selectedGrade===null?'Continue to sign in':'Continue with Grade '+selectedGrade}</span>${icon('arrow')}</button><div class="entry-help-line"><span id="entry-selection" role="status" aria-live="polite">${selectedGrade===null?'Select one grade to continue.':'Grade '+selectedGrade+' selected.'}</span><button type="button" class="text-link" data-action="entry-help">${icon('info')} Need help?</button></div>`}</div></section></main><footer class="entry-footer"><span class="entry-footer-left"><span class="eyebrow">Studyroom / Student portal</span><span aria-hidden="true">·</span><span>Built for curiosity.</span></span><span>Local demo access</span></footer></div>`;document.title=(isLogin?'Sign in':'Choose your grade')+' — Studyroom';if(focus){if(isLogin)$('#entry-account')?.focus();else $('#main')?.focus({preventScroll:true});}window.scrollTo(0,0);}
function enterWorkspace(account) {
  entryMode = null;
  signedInAccount = account;
  role = account.role;
  studentSession = role === 'student' ? account : null;
  if (studentSession) void syncPendingSheetResults();
  const attempt = state.attempt;
  if (attempt) {
    if (formal(attempt.exam) && attempt.lastClosed) {
      delete attempt.lastClosed;
      addSignal('reload');
    }
    navigate('attempt');
    tick();
    return;
  }
  navigate(role === 'admin' ? 'admin-home' : role === 'teacher' ? 'teacher-home' : 'dashboard');
}
function returnToEntry() {
  if (isGuarded()) {
    toast('Submit your formal examination before signing out.', 'error');
    return;
  }
  if (modal) closeModal();
  studentSession = signedInAccount = null;
  selectedGrade = null;
  mobileOpen = false;
  page = 'dashboard';
  role = signInRole = 'student';
  entryMode = 'grades';
  renderEntry(true);
}
function submitEntry(event) {
  if (event.target.id !== 'entry-form') return;
  event.preventDefault();
  const account = $('#entry-account');
  const password = $('#entry-password');
  const username = account.value.trim().toLowerCase();
  const banner = $('#entry-auth-error');
  banner.hidden = true;
  let firstInvalid = null;
  for (const [input, message] of [
    [account, username ? '' : 'Enter your account.'],
    [password, password.value ? '' : 'Enter your password.'],
  ]) {
    $('#' + input.id + '-error').textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      firstInvalid ??= input;
    } else {
      input.removeAttribute('aria-invalid');
    }
  }
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  const match = accountsForSignIn().find(candidate => candidate.account === username);
  if (!match || password.value !== demoPassword) {
    banner.hidden = false;
    account.setAttribute('aria-invalid', 'true');
    password.setAttribute('aria-invalid', 'true');
    account.focus();
    return;
  }
  enterWorkspace(match);
}

function persist(){try{const {results,attempts,viewedLessons}=state;localStorage.setItem(STORAGE,JSON.stringify({version:1,results,attempts,viewedLessons}));storageOkay=true;}catch(err){if(storageOkay)toast('Browser storage is full or unavailable. Changes are kept in this session only.','error');storageOkay=false;}}
function toast(msg,type='success'){const el=document.createElement('div');el.className='toast '+(type==='error'?'error':'');el.innerHTML=icon(type==='error'?'alert':'circleCheck')+'<span>'+e(msg)+'</span>';$('#toasts').append(el);setTimeout(()=>el.remove(),4200);}
const studentNav=[['dashboard','home','Overview'],['subjects','book','Subjects'],['exams','exam','Examinations'],['materials','layers','Learning materials'],['results','chart','My results']];
const teacherNav=[['teacher-home','home','Workspace']];
const labelFor=()=>({dashboard:'Overview',subjects:'Subjects',exams:'Examinations',materials:'Learning materials',results:'My results',attempt:'Examination',result:'Results',review:'Answer review','teacher-home':'Workspace','teacher-exams':'Examinations',builder:'Exam builder','teacher-materials':'Learning materials','admin-home':'Operations','admin-import':'Import examinations','admin-scores':'Scorebook','admin-integrity':'Integrity review'})[page]||'Overview';
const published=()=>state.exams.filter(x=>x.status==='published'&&(role!=='student'||!studentSession||!x.grade||x.grade==='all'||String(x.grade)===String(studentSession.grade)));
const publishedMaterials=()=>state.materials.filter(x=>x.status==='published'&&(!x.grade||!studentSession||x.grade===studentSession.grade));
const bestResult=id=>studentResults().filter(r=>r.examId===id).sort((a,b)=>Number(awaiting(a))-Number(awaiting(b))||scoreOf(b)-scoreOf(a)||b.date-a.date)[0];
const fmtDate=ms=>new Date(ms).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const tag=(txt,cls='neutral')=>`<span class="tag ${cls}">${e(txt)}</span>`;
const btn=(txt,action,classes='',attrs='',ico='')=>`<button type="button" class="btn ${classes}" data-action="${action}" ${attrs}>${ico?icon(ico):''}${e(txt)}</button>`;
const navbutton=([id,ic,txt])=>`<button class="nav-item ${page===id||(id==='exams'&&page==='attempt')||(id==='results'&&['result','review'].includes(page))?'active':''}" data-action="nav" data-page="${id}" aria-label="${txt}" ${page===id?'aria-current="page"':''}>${icon(ic)}<span class="nav-text">${txt}</span><span class="nav-indicator"></span></button>`;
function shell(content){return `<div class="shell ${role!=='student'?'teacher':''} ${isGuarded()?'formal-session':''}"><aside class="sidebar ${mobileOpen?'open':''}" aria-label="Primary navigation"><div class="brand" aria-label="Studyroom"><span class="brandmark" aria-hidden="true"><span></span><span></span><span></span><span></span></span><span class="brand-text">studyroom<span style="color:#7663a4">.</span><small>Learning, by doing.</small></span></div><nav class="nav-section"><div class="nav-label">${role==='student'?(studentSession?'Grade '+studentSession.grade+' classroom':'Your classroom'):role==='admin'?'Administration':'Teaching workspace'}</div>${(role==='student'?studentNav:role==='admin'?adminNav:teacherNav).map(navbutton).join('')}</nav><div class="side-bottom"><div class="side-note"><strong>${role==='student'?'Small steps add up.':role==='admin'?'Fair assessments.':'Make learning click.'}</strong><p>${role==='student'?'Practice a little, learn a lot. Keep showing up.':role==='admin'?'Manage exams and verify evidence with care.':'Build clear assessments and share what matters.'}</p></div><div class="profile"><div class="avatar" aria-hidden="true">${role==='student'?'ST':role==='admin'?'AD':'TE'}</div><div><strong>${e(signedInAccount.name)}</strong><small>${role==='student'&&studentSession?'Grade '+studentSession.grade+' · Demo':'Local workspace'}</small></div><button class="icon-btn entry-profile-signout" data-action="entry-signout" aria-label="Return to sign in" title="Return to sign in">${icon('logout')}</button></div></div></aside><div class="nav-overlay ${mobileOpen?'show':''}" data-action="mobile-close"></div><header class="topbar"><button class="icon-btn mobile-menu" data-action="mobile-toggle" aria-label="Open navigation">${icon('menu')}</button><div class="crumb"><span class="root-crumb">${role==='student'?(studentSession?'Grade '+studentSession.grade:'Student space'):role==='admin'?'Admin space':'Teacher space'}</span><span class="crumb-slash">/</span><b>${labelFor()}</b></div><div class="top-actions"><button class="search-trigger" ${role==='student'?'':'hidden'} data-action="search" aria-label="Search workspace">${icon('search')}<span class="search-text">Search</span><span class="key">Ctrl K</span></button></div></header><main class="main" id="main" tabindex="-1">${content}</main></div>`;}
function head(title,sub,kicker,extra=''){return `<div class="pagehead"><div><div class="heading-kicker"><span class="dot"></span><span class="eyebrow">${e(kicker)}</span></div><h1>${e(title)}</h1><p>${e(sub)}</p></div>${extra}</div>`;}
function sectionHead(title,n,link,action){return `<div class="section-head"><div class="section-title"><h2>${e(title)}</h2>${n!==null?`<span class="count">${n}</span>`:''}</div>${link?`<button class="text-link" data-action="nav" data-page="${action}">${e(link)} ${icon('arrow')}</button>`:''}</div>`;}
function progress(n,desc='Progress'){return `<div class="progress" role="progressbar" aria-label="${e(desc)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}"><span style="width:${Math.max(0,Math.min(100,n))}%"></span></div>`;}
function symbol(id){const s=subject(id);let art=id==='math'?'<path d="M9 12h18M18 3v18M31 30l11 11m0-11L31 41"/><circle cx="34" cy="11" r="7" fill="#fffefa"/><path d="M8 32h17m-17 6h17"/>':id==='science'?'<ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(45 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(-45 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8"/><circle cx="24" cy="24" r="4" fill="#1c1c1b"/><circle cx="10" cy="10" r="3" fill="#fffefa"/>':'<path d="M5 8h15l4 4 4-4h15v29H29l-5 4-5-4H5z" fill="#fffefa"/><path d="M24 12v29M10 15h8m-8 6h8m-8 6h8m12-12h8m-8 6h8m-8 6h8"/>';return `<div class="subject-symbol" style="background:${s.color}"><svg viewBox="0 0 48 48" fill="none" stroke="#1c1c1b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg></div>`;}
function heroArt(){return `<svg viewBox="0 0 220 224" aria-hidden="true"><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#1c1c1b" opacity=".27"/></pattern></defs><circle cx="110" cy="112" r="90" fill="url(#dots)"/><path d="M24 160 178 20M39 183 194 43" stroke="#1c1c1b" stroke-width="1" stroke-dasharray="3 5" opacity=".5"/><g transform="translate(27 42) rotate(-11 62 70)"><rect x="5" y="5" width="124" height="143" rx="6" fill="#1c1c1b"/><rect width="124" height="143" rx="6" fill="#fffefa" stroke="#1c1c1b" stroke-width="2"/><rect x="0" y="0" width="124" height="28" rx="5" fill="#f0c34e" stroke="#1c1c1b" stroke-width="2"/><path d="M0 28h124" stroke="#1c1c1b" stroke-width="2"/><circle cx="11" cy="14" r="2" fill="#1c1c1b"/><circle cx="20" cy="14" r="2" fill="#1c1c1b"/><path d="M17 48h55m-55 9h39" stroke="#1c1c1b" stroke-width="2.5" stroke-linecap="round"/><g stroke="#1c1c1b" stroke-width="1.5"><rect x="17" y="74" width="15" height="15" rx="2" fill="#c5d9bc"/><path d="m20 81 4 4 6-8" stroke-width="2" fill="none"/><path d="M40 81h62"/><rect x="17" y="97" width="15" height="15" rx="2" fill="#d9cdf5"/><path d="M40 104h52"/><rect x="17" y="120" width="15" height="15" rx="2" fill="#fffefa"/><path d="M40 127h45"/></g></g><g transform="translate(125 99) rotate(11 37 40)"><rect x="4" y="4" width="68" height="74" rx="5" fill="#1c1c1b"/><rect width="68" height="74" rx="5" fill="#c5d9bc" stroke="#1c1c1b" stroke-width="2"/><text x="34" y="22" text-anchor="middle" font-size="9" font-weight="800" font-family="Arial" fill="#1c1c1b">READY?</text><path d="M18 43h32M34 27v32" stroke="#1c1c1b" stroke-width="3"/><circle cx="34" cy="43" r="15" fill="none" stroke="#1c1c1b" stroke-width="1.5"/><text x="34" y="67" text-anchor="middle" font-size="7" font-weight="700" font-family="Arial">PRACTICE</text></g><path d="m181 25 4 13 13 4-13 4-4 13-4-13-13-4 13-4z" fill="#f0c34e" stroke="#1c1c1b" stroke-width="1.5"/><circle cx="28" cy="190" r="8" fill="#f0c34e" stroke="#1c1c1b" stroke-width="1.5"/><path d="M18 210h50m95-19h35" stroke="#1c1c1b" stroke-width="1.5" stroke-linecap="round"/></svg>`;}
function subjectCard(s){const exams=published().filter(x=>x.subject===s.id),done=exams.filter(x=>bestResult(x.id)).length;const mat=publishedMaterials().filter(m=>m.subject===s.id).length;return `<article class="card subject-card"><div class="subject-top">${symbol(s.id)}<span class="eyebrow muted">/ ${s.code}</span></div><h3>${s.name}</h3><p>${s.desc}</p><div class="bottom"><span>${exams.length} exam${exams.length===1?'':'s'} · ${mat} lesson${mat===1?'':'s'}</span><button data-action="subject" data-id="${s.id}" aria-label="Open ${s.name}">${icon('upRight')}</button></div>${done?`<div style="margin-top:8px">${progress(pct(done,exams.length),s.name+' exam completion')}</div>`:''}</article>`;}
function examCard(x){const s=subject(x.subject),r=bestResult(x.id),active=state.attempt?.examId===x.id;return `<article class="card exam-card"><div class="exam-top"><span class="tag" style="background:${s.color}">${e(s.name)}</span>${active?tag('In progress','yellow'):r?tag('Completed','green'):tag('Available')}</div><h3>${e(x.title)}</h3><div class="exam-meta"><span>${icon('clock')} ${x.duration} min</span><span>${icon('exam')} ${x.questions.length} questions</span></div><div class="bottom"><span class="muted">${formal(x)?'Formal exam':r?(awaiting(r)?'Awaiting marking':'Best: '+scoreOf(r)+'%'):'Practice'}</span>${btn(active?'Resume':r?'Retake':'Start exam','start','btn-sm '+(active?'btn-yellow':'btn-dark'),`data-id="${e(x.id)}"`,'arrow')}</div></article>`;}
function materialCard(m){const s=subject(m.subject);return `<article class="card material-card"><div class="material-cover" style="background:${s.color}"><div class="eyebrow">${e(s.short)} / Learning material</div>${icon('book')}</div><div class="material-content"><h3>${e(m.title)}</h3><p>${e(m.description||'HTML learning material')}</p><div class="bottom">${state.read.includes(m.id)?tag('Viewed','green'):tag('HTML lesson')}${btn('Open lesson','lesson','btn-sm',`data-id="${e(m.id)}"`,'upRight')}</div></div></article>`;}
function empty(title,sub,action='',txt=''){return `<div class="empty">${icon('file')}<h3>${e(title)}</h3><p>${e(sub)}</p>${action?btn(txt,'nav','btn',`data-page="${action}"`):''}</div>`;}
function dashboard(){const available=published(),completed=available.filter(x=>bestResult(x.id)).length,lessons=publishedMaterials(),read=lessons.filter(m=>state.read.includes(m.id)).length,percent=pct(completed+read,available.length+lessons.length),next=(state.attempt&&available.find(x=>x.id===state.attempt.examId))||available.find(x=>!bestResult(x.id))||available[0];return head('Your learning space.','A little progress every day makes a big difference.',studentSession?'Grade '+studentSession.grade+' / Student dashboard':'Student dashboard',`<div class="date"><span>Today</span><b>${e(new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))}</b></div>`)+`<div class="hero-layout"><section class="hero" aria-label="Featured examination"><div class="hero-content"><div class="hero-tag">${icon('spark')} ${next?'Your next challenge':'Start learning'}</div><h2>${next?'Ready to put your knowledge to work?':'Build your next skill.'}</h2><p>${next?`Up next: <b>${e(next.title)}</b>. Take it at your own pace and see what you know.`:'Explore lessons and build a little momentum today.'}</p>${next?btn(state.attempt?.examId===next.id?'Resume examination':'Take the challenge','start','btn-dark btn-shadow',`data-id="${e(next.id)}"`,'arrow'):btn('Explore lessons','nav','btn-dark btn-shadow','data-page="materials"','arrow')}</div><div class="hero-art">${heroArt()}</div></section><section class="card stat-panel" aria-label="Learning progress"><div class="head"><h3>Your progress</h3><span class="tag green">${percent===100?'All done':'Keep going'}</span></div><div class="stat-numbers"><div class="big-stat mono">${percent}%</div><div class="label">of learning<br>activities completed</div></div>${progress(percent,'Overall learning progress')}<p class="muted" style="font-size:11px;margin-top:8px">${completed+read} of ${available.length+lessons.length} activities completed</p><div class="stat-foot"><span class="sub"><span class="tiny-square" style="background:var(--green)"></span><span><b>${completed}/${available.length}</b><br><span class="muted">Exams</span></span></span><span class="sub"><span class="tiny-square" style="background:var(--lav)"></span><span><b>${read}/${lessons.length}</b><br><span class="muted">Lessons</span></span></span><button class="text-link" data-action="nav" data-page="results" aria-label="View results">${icon('upRight')}</button></div></section></div><section class="section">${sectionHead('Pick a subject',subjects.length,'All subjects','subjects')}<div class="subjects-grid">${subjects.map(subjectCard).join('')}</div></section><section class="section">${sectionHead('Examinations',available.length,'View all exams','exams')}<div class="exam-grid">${available.length?available.slice(0,3).map(examCard).join(''):empty('No examinations yet','Check back after your teacher publishes an exam.')}</div></section><section class="section">${sectionHead('Learning materials',lessons.length,'Browse lessons','materials')}<div class="material-grid">${lessons.length?lessons.slice(0,3).map(m=>materialCard(m)).join(''):empty('No lessons yet','Your teacher can upload HTML lessons.')}</div></section>`;}
function subjectPage(){return head('Explore subjects','Choose a subject to find examinations and learning materials.','Learning library')+`<div class="subjects-grid">${subjects.map(subjectCard).join('')}</div>`+(filter!=='all'?subjectDetail(filter):`<div class="section">${sectionHead('Keep learning',null,'Browse lessons','materials')}<div class="material-grid">${publishedMaterials().map(m=>materialCard(m)).join('')||empty('No lessons yet','Published lessons will appear here.')}</div></div>`);}
function subjectDetail(id){const s=subject(id),xs=published().filter(x=>x.subject===id),ms=publishedMaterials().filter(m=>m.subject===id);return `<section class="section"><div class="section-head"><div><h2>${e(s.name)} examinations</h2><p>Test what you know.</p></div>${btn('Clear selection','clear-subject','btn-sm','','x')}</div><div class="exam-grid">${xs.map(examCard).join('')||empty('No examinations','No examinations have been published for this subject.')}</div></section><section class="section">${sectionHead(s.name+' learning materials',ms.length,'','')}<div class="material-grid">${ms.map(m=>materialCard(m)).join('')||empty('No lessons','No lessons have been published for this subject.')}</div></section>`;}
function filters(){return `<div class="toolbar"><div class="filters" role="group" aria-label="Filter by subject">${[['all','All subjects'],...subjects.map(s=>[s.id,s.name])].map(([id,name])=>`<button class="filter ${filter===id?'active':''}" data-action="filter" data-id="${id}" aria-pressed="${filter===id}">${e(name)}</button>`).join('')}</div><label class="search-box">${icon('search')}<span class="sr-only">Search by title</span><input id="list-search" placeholder="Search by title" value="${e(query)}"></label></div>`;}
function filterItems(items){return items.filter(x=>(filter==='all'||x.subject===filter)&&(!query||[x.title,x.description,subject(x.subject).name].join(' ').toLowerCase().includes(query.toLowerCase())));}
function listGrid(kind){let items=filterItems(kind==='exams'?published():publishedMaterials());return items.length?items.map(x=>kind==='exams'?examCard(x):materialCard(x)).join(''):empty('No matching '+(kind==='exams'?'examinations':'lessons'),'Try a different search or subject.');}
function examsPage(){return head('Examinations','Choose an assessment, answer at your own pace and review your results.','Practice & assessment')+filters()+`<div class="exam-grid" id="list-grid">${listGrid('exams')}</div>`;}
function materialsPage(){return head('Learning materials','Explore lesson slides and study at your own pace.','Learn & explore')+filters()+`<div class="material-grid" id="list-grid">${listGrid('materials')}</div>`;}
function attemptPage(){const a=state.attempt;if(!a){page='exams';return examsPage();}const x=a.exam,q=x.questions[a.index],answered=x.questions.filter((q,i)=>completeAnswer(q,a.answers[i])).length,flagged=a.flags.includes(a.index),remaining=Math.max(0,Math.ceil((a.ends-Date.now())/1000));return `<div class="exam-page"><div class="exam-header"><div>${formal(x)?'<span class="eyebrow muted">FORMAL / ASSESSMENT IN PROGRESS</span>':`<button class="text-link" data-action="nav" data-page="exams">${icon('left')} Back to examinations</button>`}<h1>${e(x.title)}</h1><span class="muted">${e(subject(x.subject).name)} · ${fmtPoints(totalPoints(x.questions))} points</span></div><div class="timer ${remaining<60?'urgent':''}" id="timer" role="timer" aria-label="Time remaining">${icon('clock')} <span class="mono" id="time-text">${timeFormat(remaining)}</span></div></div>${formal(x)?integrityStrip(a):''}<div class="exam-progress-top"><span>${answered} of ${x.questions.length} answered</span><span>${pct(answered,x.questions.length)}%</span></div>${progress(pct(answered,x.questions.length),'Answered questions')}<div class="exam-workspace"><section class="card question-panel"><div class="q-label"><span class="tag yellow">Question ${a.index+1} of ${x.questions.length}</span><button class="btn btn-sm ${flagged?'btn-yellow':'btn-ghost'}" data-action="flag" aria-pressed="${flagged}">${icon('flag')} ${flagged?'Flagged':'Flag for review'}</button></div>${passageOf(x,q)?'<div class="reading-layout">'+passagePanel(passageOf(x,q)):'<div style="margin-top:12px">'}<div class="question-body"><span class="mixed-type">${e(qTypes[qType(q)])} · ${fmtPoints(pointsOf(q))} pts</span><h2 id="question-title">${e(q.prompt)}</h2>${questionInput(q,a,a.index)}</div></div><div class="question-footer">${btn('Previous','q-prev','',a.index===0?'disabled':'','left')}${a.index<x.questions.length-1?btn('Next question','q-next','btn-dark','','arrow'):btn('Finish & submit','submit','btn-dark','','check')}</div></section><aside class="card question-nav"><h3>Question navigator</h3><span class="muted" style="font-size:11px">Jump to any question</span><div class="qgrid">${x.questions.map((_,i)=>`<button class="qnum ${completeAnswer(x.questions[i],a.answers[i])?'answered':partialAnswer(x.questions[i],a.answers[i])?'qnav-partial':''} ${a.index===i?'current':''} ${a.flags.includes(i)?'flagged':''}" data-action="q-jump" data-index="${i}" aria-label="Question ${i+1}${completeAnswer(x.questions[i],a.answers[i])?', answered':partialAnswer(x.questions[i],a.answers[i])?', partially answered':''}${a.flags.includes(i)?', flagged':''}" ${a.index===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><div class="qlegend"><span><i class="tiny-square" style="background:var(--green)"></i> Answered</span><span><i class="tiny-square" style="background:var(--lav)"></i> In progress</span><span><i class="tiny-square" style="background:var(--white);border-color:#a6a49b"></i> Unanswered</span><span><i class="tiny-square" style="background:var(--mustard)"></i> Flagged</span></div>${btn('Submit exam','submit','btn-yellow full','','check')}<p class="summary-note">${formal(x)?'Your answers are saved locally. Submit to leave the exam workspace.':'Your answers are saved locally as you work. The timer continues if you leave this screen.'}</p></aside></div></div>`;}
function timeFormat(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
function resultRow(result) {
  const sent = result.sheetReceipt
    ? tag(result.sheetReceipt.finalScore === null ? 'Awaiting marking' : 'Saved to Sheets', 'green')
    : tag('Pending Sheets', 'yellow');
  return `<article class="card result-row"><div class="result-icon">${icon('circleCheck','icon-lg')}</div>
    <div><h3>${e(result.title)}</h3><p>${e(subject(result.subject).name)} · ${fmtDate(result.date)}</p></div>
    <div class="result-end"><span class="score mono">${scoreOf(result)}%</span>${sent}${btn('View result','result','btn-sm','data-id="' + e(result.id) + '"','arrow')}</div>
  </article>`;
}
function resultsPage(){const rs=studentResults().slice().sort((a,b)=>b.date-a.date),finals=rs.filter(r=>!awaiting(r));return head('My results','Review your completed examinations and learn from your answers.','Your progress')+`<div class="teacher-stats"><div class="card teacher-stat"><div><span class="eyebrow muted">Attempts</span><div class="value">${rs.length}</div></div><div class="stat-icon">${icon('exam')}</div></div><div class="card teacher-stat"><div><span class="eyebrow muted">Average score</span><div class="value">${finals.length?Math.round(finals.reduce((sum,r)=>sum+scoreOf(r),0)/finals.length):0}%</div></div><div class="stat-icon" style="background:var(--green)">${icon('chart')}</div></div><div class="card teacher-stat"><div><span class="eyebrow muted">Best score</span><div class="value">${finals.length?Math.max(...finals.map(scoreOf)):0}%</div></div><div class="stat-icon" style="background:var(--mustard)">${icon('spark')}</div></div></div><div class="result-list">${rs.length?rs.map(resultRow).join(''):empty('Your results will appear here','Take your first examination to see your score and answer explanations.','exams','Browse exams')}</div>`;}
function resultPage(){const r=studentResults().find(x=>x.id===resultId);if(!r){page='results';return resultsPage();}return markAttemptResult(r);}
function reviewPage(){const r=studentResults().find(x=>x.id===reviewId);if(!r||!canReview(r)){page='results';return resultsPage();}return mixedResultReview(r);}
function teacherHome(){return staffWorkspace('Teaching workspace');}
function render(){if(entryMode){renderEntry();return;}const pages={dashboard,subjects:subjectPage,exams:examsPage,materials:materialsPage,attempt:attemptPage,results:resultsPage,result:resultPage,review:reviewPage,'teacher-home':teacherHome,'admin-home':adminHome};let oldReading=$('.question-panel .reading-sheet'),oldScroll=oldReading?.querySelector('.reading-text')?.scrollTop||0,oldId=oldReading?.dataset.readingId;$('#app').innerHTML=shell((pages[page]||dashboard)());let newReading=$('.question-panel .reading-sheet');if(oldId&&newReading?.dataset.readingId===oldId)newReading.querySelector('.reading-text').scrollTop=oldScroll;document.title=labelFor()+' — Studyroom';}
function navigate(p,keepFilter=false){if(role!=='student'&&p!==role+'-home')return;if(isGuarded()&&p!=='attempt'){toast('Submit your formal examination to leave this workspace.','error');return;}page=p;mobileOpen=false;if(!keepFilter){filter='all';query='';}render();window.scrollTo(0,0);$('#main')?.focus({preventScroll:true});}

function startExam(id){const x=published().find(x=>x.id===id);if(!x){toast('This examination is no longer available.','error');return;}if(state.attempt?.examId===id){navigate('attempt');return;}if(isGuarded()){toast('Submit the active formal examination before starting another.','error');return;}if(state.attempt){confirmModal('Another exam is in progress','Starting a new examination will discard the current attempt. You can cancel and resume your previous examination instead.','Start new exam',()=>startFresh(x));return;}openModal('Start examination',`<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px"><span class="tag" style="background:${subject(x.subject).color}">${e(subject(x.subject).name)}</span>${tag(x.duration+' minutes','yellow')}${tag(x.questions.length+' questions')}</div><h2 style="margin-bottom:9px">${e(x.title)}</h2><p>${e(x.description||'Answer each question to the best of your ability.')}</p><div class="builder-tip"><strong>${icon('clock')} Before you begin</strong>${formal(x)?'This is a formal exam. Fullscreen will be requested, and the system records tab hiding, fullscreen exits and blocked clipboard actions. Question groups and multiple-choice options are shuffled; linked reading questions stay together. Signals are recorded on this device. Submit to leave the workspace. The timer continues during interruptions; answer keys are withheld until release.':'The timer starts when you select Begin. Answers are saved locally and the timer continues even if you leave the examination screen.'}</div>`,[{text:'Cancel',action:'close-modal'},{text:'Begin exam',classes:'btn-dark',fn:()=>startFresh(x),icon:'arrow'}]);}
function startFresh(x){startIntegrityExam(x);}
function finishExam(expired=false){const a=state.attempt;if(!a)return;const r={id:a.id||crypto.randomUUID(),examId:a.examId,revision:a.exam.revision,title:a.exam.title,subject:a.exam.subject,questions:clone(a.exam.questions),passages:clone(a.exam.passages||[]),answers:clone(a.answers),marks:a.exam.questions.map((q,i)=>gradeQuestion(q,a.answers[i])),total:a.exam.questions.length,date:Date.now(),expired,formal:formal(a.exam),events:clone(a.events||[]),studentKey:a.studentKey||currentStudent(),student:a.student||studentSession?.account||'student',grade:a.grade||studentSession?.grade||null,released:!formal(a.exam)};updateMarkTotals(r);r.sheetSubmission = createSheetSubmission(r);state.results.push(r);state.attempt=null;hiddenSignal=null;persist();void syncSheetResult(r);if(formal(a.exam)&&document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});if(modal?.kind==='submit')closeModal();if(role==='student'){resultId=r.id;navigate('result');}else render();toast(expired?'Time is up. Your examination was submitted.':awaiting(r)?'Submitted. Written responses are awaiting marking.':'Examination submitted. Your results are ready.');}
function submitExam(){const a=state.attempt;if(!a)return;const left=a.exam.questions.filter((q,i)=>!completeAnswer(q,a.answers[i])).length;confirmModal('Submit your examination?',left?`You have ${left} unanswered question${left===1?'':'s'}. Unanswered or incomplete questions receive no points. You cannot change your answers after submitting.`:'You have answered every question. Once submitted, you cannot change your answers.','Submit exam',()=>finishExam(),'btn-yellow','submit');}
function tick(){if(entryMode||role!=='student'||!state.attempt)return;const remain=Math.max(0,Math.ceil((state.attempt.ends-Date.now())/1000));if(remain===0){finishExam(true);return;}const txt=$('#time-text');if(txt)txt.textContent=timeFormat(remain);$('#timer')?.classList.toggle('urgent',remain<60);}
function openModal(title,body,buttons=[],wide=false,kind='generic'){returnFocus=document.activeElement;modal={title,body,buttons,wide,kind};$('#modal-root').innerHTML=`<div class="modal-backdrop" data-action="backdrop"><section class="modal ${wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${e(title)}</h2><button class="icon-btn" data-action="close-modal" aria-label="Close dialog">${icon('x')}</button></div><div class="modal-body">${body}</div>${buttons.length?`<div class="modal-foot">${buttons.map((b,i)=>btn(b.text,b.action||'modal-button',b.classes||'',`data-modal-index="${i}"`,b.icon||'')).join('')}</div>`:''}</section></div>`;document.body.style.overflow='hidden';$('#app').inert=true;requestAnimationFrame(()=>{const el=$('#modal-root input:not([type=hidden])')||$('#modal-root .modal-head button');el?.focus();});}
function closeModal(){if(!modal)return;$('#modal-root').innerHTML='';modal=null;document.body.style.overflow='';$('#app').inert=false;if(returnFocus?.isConnected)returnFocus.focus();returnFocus=null;}
function confirmModal(title,text,confirm,fn,classes='btn-dark',kind='confirm'){openModal(title,`<p>${e(text)}</p>`,[{text:'Cancel',action:'close-modal'},{text:confirm,classes,fn}],false,kind);}
function openLesson(id){const m=state.materials.find(x=>x.id===id);if(!m||(role==='student'&&!publishedMaterials().includes(m)))return;openModal(m.title,`<iframe class="lesson-frame" id="lesson-frame" title="${e(m.title)}" sandbox="${id===lessonId?'allow-scripts':''}" referrerpolicy="no-referrer" ${id===lessonId?'src="./toan-lop-4-bai-25.html"':''}></iframe><p class="lesson-note">Sandboxed lesson preview. Self-contained HTML is supported; external resources and navigation may be blocked.</p>`,[{text:'Close lesson',action:'close-modal'}],true,'lesson');const csp='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data: blob:; font-src data:; media-src data:; connect-src \'none\'; form-action \'none\'; base-uri \'none\'">';if(id!==lessonId)$('#lesson-frame').srcdoc='<!doctype html>'+csp+m.html.replace(/^\s*<!doctype[^>]*>/i,'');if(role==='student'&&!state.read.includes(id)){state.read.push(id);persist();render();$('#app').inert=true;toast('Lesson marked as viewed.');}}
function searchResults(term = '') {
  const query = term.toLowerCase().trim();
  const items = [
    ...published().map(exam => ({ item: exam, label: 'Examination', action: 'search-start', icon: 'exam' })),
    ...publishedMaterials().map(lesson => ({ item: lesson, label: 'Learning material', action: 'search-lesson', icon: 'file' })),
  ];
  const matches = items.filter(({ item, label }) =>
    [item.title, label, subject(item.subject).name].join(' ').toLowerCase().includes(query));
  return matches.length ? matches.map(({ item, label, action, icon: glyph }) =>
    '<div class="search-result">' + btn(item.title + ' · ' + label, action, '', 'data-id="' + e(item.id) + '"', glyph) + '</div>'
  ).join('') : '<p class="muted">No results.</p>';
}
function openSearch(){openModal('Search workspace',`<label class="search-box">${icon('search')}<span class="sr-only">Search workspace</span><input id="global-search" placeholder="Search exams and lessons" autocomplete="off"></label><div id="search-results">${searchResults()}</div>`,[],false,'search');}
function changeQuestion(n){const a=state.attempt;if(!a)return;a.index=Math.max(0,Math.min(a.exam.questions.length-1,n));persist();render();$('.question-panel h2')?.scrollIntoView({block:'nearest'});}
function answer(i){const a=state.attempt;if(!a)return;a.answers[a.index]=i;persist();render();$(`.answer[data-index="${i}"]`)?.focus({preventScroll:true});}
function action(event) {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const { action: name, id, page: destination } = button.dataset;
  const index = Number(button.dataset.index);

  switch (name) {
    case 'backdrop':
      if (event.target === button) closeModal();
      break;
    case 'modal-button': {
      const callback = modal?.buttons[Number(button.dataset.modalIndex)]?.fn;
      closeModal();
      callback?.();
      break;
    }
    case 'close-modal': closeModal(); break;
    case 'entry-next':
      if (!availableGrades.has(selectedGrade)) return;
      signInRole = 'student';
      entryMode = 'login';
      renderEntry(true);
      break;
    case 'entry-back':
      signInRole = 'student';
      entryMode = 'grades';
      renderEntry(true);
      break;
    case 'entry-teacher':
    case 'entry-admin':
      signInRole = name === 'entry-teacher' ? 'teacher' : 'admin';
      entryMode = 'login';
      renderEntry(true);
      break;
    case 'entry-signout': returnToEntry(); break;
    case 'entry-password': {
      const input = $('#entry-password');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      button.setAttribute('aria-pressed', String(show));
      button.innerHTML = icon(show ? 'eyeOff' : 'eye');
      break;
    }
    case 'entry-demo':
      $('#entry-account').value = id;
      $('#entry-password').value = demoPassword;
      for (const field of ['entry-account', 'entry-password']) {
        $('#' + field).removeAttribute('aria-invalid');
        $('#' + field + '-error').textContent = '';
      }
      $('#entry-auth-error').hidden = true;
      $('#entry-form button[type=submit]').focus();
      break;
    case 'entry-help':
      openModal('Need help signing in?', '<p>Choose Grade 4 or 6 to see the student demo accounts. Use the header to sign in as a teacher or admin.</p>', [{text: 'Got it', action: 'close-modal'}]);
      break;
    case 'nav': navigate(destination); break;
    case 'mobile-toggle': mobileOpen = !mobileOpen; render(); break;
    case 'mobile-close': mobileOpen = false; render(); break;
    case 'search': openSearch(); break;
    case 'search-start': closeModal(); startExam(id); break;
    case 'search-lesson': closeModal(); openLesson(id); break;
    case 'subject':
      filter = id;
      query = '';
      navigate('subjects', true);
      requestAnimationFrame(() => $('.subject-card')?.parentElement?.nextElementSibling?.scrollIntoView({behavior: 'smooth', block: 'start'}));
      break;
    case 'clear-subject': filter = 'all'; render(); break;
    case 'filter': filter = id; render(); break;
    case 'start': startExam(id); break;
    case 'answer': answer(index); break;
    case 'q-prev': changeQuestion(state.attempt.index - 1); break;
    case 'q-next': changeQuestion(state.attempt.index + 1); break;
    case 'q-jump': changeQuestion(index); break;
    case 'flag': {
      const attempt = state.attempt;
      if (attempt.flags.includes(attempt.index)) {
        attempt.flags = attempt.flags.filter(flag => flag !== attempt.index);
      } else {
        attempt.flags.push(attempt.index);
      }
      persist();
      render();
      break;
    }
    case 'submit': submitExam(); break;
    case 'result': resultId = id; navigate('result'); break;
    case 'review':
      if (studentResults().some(result => result.id === id && canReview(result))) {
        reviewId = id;
        navigate('review');
      }
      break;
    case 'lesson': openLesson(id); break;
    case 'integrity-fs': requestExamFullscreen(); break;
    case 'sheet-retry': {
      const result = studentResults().find(item => item.id === id);
      if (result) void syncSheetResult(result);
      break;
    }
    case 'mix-tile-add':
    case 'mix-tile-remove':
    case 'mix-tile-undo':
    case 'mix-tile-reset': {
      const attempt = state.attempt;
      const chosen = attempt.answers[attempt.index] ?? [];
      if (name === 'mix-tile-reset') chosen.length = 0;
      if (name === 'mix-tile-undo') chosen.pop();
      if (name === 'mix-tile-remove') {
        const position = chosen.indexOf(index);
        if (position !== -1) chosen.splice(position, 1);
      }
      if (name === 'mix-tile-add' && !chosen.includes(index)) chosen.push(index);
      attempt.answers[attempt.index] = chosen;
      persist();
      render();
      break;
    }
  }
}
document.addEventListener('click',action);
document.addEventListener('submit',submitEntry);
document.addEventListener('change',ev=>{if(ev.target.name!=='entry-grade')return;selectedGrade=Number(ev.target.value);$$('.grade-option').forEach(label=>label.classList.toggle('selected',label.querySelector('input').checked));const next=$('[data-action="entry-next"]');next.disabled=false;$('#entry-continue-text').textContent='Continue with Grade '+selectedGrade;$('#entry-selection').textContent='Grade '+selectedGrade+' selected.';});
document.addEventListener('input',ev=>{if(!['entry-account','entry-password'].includes(ev.target.id))return;ev.target.removeAttribute('aria-invalid');$('#'+ev.target.id+'-error').textContent='';$('#entry-auth-error').hidden=true;});
document.addEventListener('input',ev=>{const el=ev.target;if(el.id==='list-search'){query=el.value;const grid=$('#list-grid');if(grid)grid.innerHTML=listGrid(page);}else if(el.id==='global-search')$('#search-results').innerHTML=searchResults(el.value);else if(el.dataset.field||el.dataset.qfield)updateField(el);});
document.addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();if(role==='student'&&!modal&&!entryMode&&!isGuarded())openSearch();return;}if(ev.key==='Escape'){if(modal)closeModal();else if(mobileOpen){mobileOpen=false;render();}return;}if(modal&&ev.key==='Tab'){const focusables=$$('#modal-root button:not([disabled]),#modal-root input:not([disabled]),#modal-root select,#modal-root textarea,#modal-root iframe');if(!focusables.length)return;let first=focusables[0],last=focusables[focusables.length-1];if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}return;}if(!entryMode&&!modal&&page==='attempt'&&ev.target.closest('[role=radio]')&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();const i=+ev.target.dataset.index;let n=state.attempt?.exam.questions[state.attempt.index]?.options?.length||4;answer((i+(ev.key==='ArrowDown'||ev.key==='ArrowRight'?1:n-1))%n);}});
/* Studyroom assessment operations: transparent, local-only integrity monitoring. */
const adminNav=[['admin-home','home','Overview']];
const formal=x=>x?.mode==='formal';
const currentStudent=()=>studentSession?`${studentSession.account}:grade-${studentSession.grade}`:'demo:unassigned';
const studentResults=()=>state.results.filter(r=>r.studentKey===currentStudent());
const canReview=r=>!awaiting(r)&&(!r.formal||!!r.released);
const getEvents=r=>r.events||[];
const scoreOf=r=>r.sheetReceipt?.finalScore??r.score;
function adminHome(){return staffWorkspace('Administration');}
function staffWorkspace(title) {
  return head(title, '', roleLabels[role]) +
    '<section class="card ops-panel"><h2>Course content</h2><p>Edit accounts, examinations and lessons in the project source and publish a new version.</p><a class="btn" href="https://github.com/thien-0408/e-teach">Open project repository</a></section>' +
    '<section class="card ops-panel"><h2>Scorebook</h2><p>Open the private Google Sheet shared by its owner to view scores submitted by learners.</p></section>';
}
function shuffled(a){let v=[...a];for(let i=v.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]];}return v;}
function isGuarded(){return !!(state.attempt&&formal(state.attempt.exam)&&role==='student'&&!entryMode);}
function startIntegrityExam(x){let exam=clone(x);if(formal(exam)){let groups=[],byPassage=new Map();for(let q of exam.questions){if(q.passageId){if(!byPassage.has(q.passageId)){let g=[];byPassage.set(q.passageId,g);groups.push(g);}byPassage.get(q.passageId).push(q);}else groups.push([q]);}exam.questions=shuffled(groups).flat().map(q=>{if(qType(q)!=='mcq')return q;let order=shuffled(q.options.map((_,i)=>i));return {...q,options:order.map(i=>q.options[i]),sourceChoiceOrder:order,correct:order.indexOf(q.correct)};});}exam.questions.forEach(q=>{if(qType(q)==='rearrange'){q.tileOrder=shuffled(q.tokens.map((_,i)=>i));if(q.tileOrder.length>1&&q.tileOrder.every((v,i)=>v===i))q.tileOrder.reverse();}});state.attempt={id:crypto.randomUUID(),examId:x.id,exam,answers:Array(exam.questions.length).fill(null),flags:[],events:[],studentKey:currentStudent(),student:studentSession?.account||'student',grade:studentSession?.grade||null,index:0,started:Date.now(),ends:Date.now()+x.duration*60000};persist();navigate('attempt');if(formal(exam)){requestExamFullscreen();toast('Formal exam started. Integrity monitoring is active.');}else toast('Examination started. Good luck!');}
function requestExamFullscreen(){let a=state.attempt;if(!a||!formal(a.exam))return;if(document.fullscreenElement){a.fullscreenEntered=true;persist();return;}if(!document.documentElement.requestFullscreen){toast('Fullscreen is unavailable. Monitoring continues.');return;}try{document.documentElement.requestFullscreen().then(()=>{if(state.attempt===a){a.fullscreenEntered=true;persist();refreshIntegrity();}}).catch(()=>toast('Fullscreen was not enabled. You may continue; monitoring remains active.'));}catch(err){toast('Fullscreen unavailable. Monitoring continues.');}}
function addSignal(type,extra={}){let a=state.attempt;if(!isGuarded())return;let prev=a.events?.at(-1);if(prev?.type===type&&Date.now()-prev.time<1200)return;(a.events||=[]).push({type,time:Date.now(),question:a.index+1,...extra});persist();refreshIntegrity();if(type!=='hidden')toast('Integrity signal recorded. Continue your exam.','error');}
function refreshIntegrity(){let el=$('#integrity-count');if(el)el.textContent=getEvents(state.attempt).length+' recorded';let fs=$('#integrity-fs');if(fs)fs.textContent=document.fullscreenElement?'Fullscreen on':'Enter fullscreen';let note=$('#integrity-warning');if(note)note.hidden=!getEvents(state.attempt).length;}
function integrityStrip(a){return `<div class="exam-integrity-strip"><div class="integrity-main"><span class="integrity-icon">${icon('flag')}</span><div><strong>Formal examination · monitored session</strong><small>Tab visibility, fullscreen exits and clipboard actions are recorded. Signals are stored on this device.</small></div></div><div class="integrity-actions"><span class="tag yellow" id="integrity-count">${getEvents(a).length} recorded</span><button class="btn btn-sm" data-action="integrity-fs" id="integrity-fs">${document.fullscreenElement?'Fullscreen on':'Enter fullscreen'}</button></div></div><div id="integrity-warning" class="ops-notice yellow" ${getEvents(a).length?'':'hidden'} role="status">${icon('alert')} An integrity signal was recorded. Return to the exam and continue; this is not an automatic penalty.</div>`;}
let hiddenSignal=null;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&isGuarded()){addSignal('hidden');hiddenSignal=state.attempt?.events?.at(-1);if(hiddenSignal?.type!=='hidden')hiddenSignal=null;}else if(!document.hidden&&hiddenSignal){hiddenSignal.duration=Math.max(0,Math.round((Date.now()-hiddenSignal.time)/1000));hiddenSignal=null;persist();refreshIntegrity();toast('Welcome back. The tab interruption has been recorded.','error');}});
document.addEventListener('fullscreenchange',()=>{if(!isGuarded())return;const a=state.attempt;if(document.fullscreenElement){a.fullscreenEntered=true;persist();}else if(a.fullscreenEntered){a.fullscreenEntered=false;addSignal('fullscreen');}refreshIntegrity();});
for(const event of ['copy','cut','paste'])document.addEventListener(event,ev=>{if(isGuarded()&&ev.target.closest?.('.question-panel')){ev.preventDefault();addSignal('clipboard',{method:event});}});
window.addEventListener('pagehide',()=>{if(isGuarded()){state.attempt.lastClosed=Date.now();persist();}});


const qTypes={mcq:'Multiple choice',tf:'True / False',rearrange:'Sentence rearrangement',rewrite:'Sentence rewriting',short:'Short answer'};
const totalPoints=qs=>qs.reduce((n,q)=>n+pointsOf(q),0);
const fmtPoints=n=>Number(Number(n).toFixed(3)).toString();
const passageOf=(x,q)=>(x.passages||[]).find(p=>p.id===q.passageId);
const partialAnswer=(q,a)=>qType(q)==='rearrange'&&Array.isArray(a)&&a.length>0&&!completeAnswer(q,a);
const responseText=(q,a)=>a===null||a===undefined?'Unanswered':qType(q)==='rearrange'?(Array.isArray(a)?a.map(i=>q.tokens[i]).join(' '):'Unanswered'):isWritten(q)?a.trim()||'Unanswered':q.options?.[a]||'Unanswered';
const keyText=q=>qType(q)==='rearrange'?(q.tokens||[]).join(' '):isWritten(q)?acceptedOf(q).join('\nOR\n')||'Teacher-marked response':q.options?.[q.correct]??'Not set';
const pendingCount=r=>(r.marks||[]).filter(m=>m.pending).length;
const awaiting=r=>pendingCount(r)>0;
const scoreText=r=>awaiting(r)?scoreOf(r)+'% provisional':scoreOf(r)+'%';
function passagePanel(p){return `<aside class="reading-sheet" data-reading-id="${e(p.id)}" tabindex="0" aria-label="Reading passage"><span class="mixed-type">${icon('book')} Reading passage</span><h3>${e(p.title||'Read the passage')}</h3><div class="reading-text" tabindex="0">${e(p.text)}</div><div class="mixed-guide" style="margin-top:8px">Scroll to read the full passage.</div></aside>`;}
function questionInput(q,a,i,preview=false){let t=qType(q),val=preview?null:a.answers[i],attr=preview?'disabled':'';if(isWritten(q))return `<p class="instruction">${t==='rewrite'?'Rewrite the sentence without changing its meaning.':'Type your response.'} ${q.prefix?'Complete the given sentence starter.':''}</p>${q.prefix?`<div class="sentence-prefix">${e(q.prefix)} …</div>`:''}<label class="sr-only" for="${preview?'preview-written-'+i:'written-answer'}">Your answer</label><textarea id="${preview?'preview-written-'+i:'written-answer'}" class="write-box" maxlength="4000" ${attr} placeholder="${q.prefix?'Type the continuation here…':'Type your answer here…'}">${e(val||'')}</textarea><div class="write-foot"><span id="${preview?'preview-status-'+i:'write-status'}">${preview?'Student response area':completeAnswer(q,val)?'Saved locally':'Not answered'}</span><span id="${preview?'preview-count-'+i:'write-count'}">${String(val||'').length} / 4000</span></div>`;if(t==='rearrange'){let order=preview?shuffled(q.tokens.map((_,j)=>j)):(q.tileOrder||q.tokens.map((_,j)=>j)),chosen=Array.isArray(val)?val:[],bank=order.filter(j=>!chosen.includes(j));return `<p class="instruction">Select the tiles in the correct order. Select a placed tile to return it, or use Undo.</p><div class="tile-zone compose"><div class="tile-label"><span>Your sentence</span><span>${chosen.length}/${q.tokens.length} tiles</span></div><div class="tile-pool">${chosen.map(j=>`<button type="button" class="word-tile chosen" data-action="mix-tile-remove" data-index="${j}" aria-label="Return ${e(q.tokens[j])} to word bank" ${attr}>${e(q.tokens[j])}</button>`).join('')||'<span class="muted">Choose words below to build your sentence.</span>'}</div></div><div class="tile-zone"><div class="tile-label">Word bank</div><div class="tile-pool">${bank.map(j=>`<button type="button" class="word-tile" data-action="mix-tile-add" data-index="${j}" ${attr}>${e(q.tokens[j])}</button>`).join('')||'<span class="mix-status">All tiles placed.</span>'}</div></div><div class="tile-controls">${btn('Undo last','mix-tile-undo','btn-sm',chosen.length&&!preview?'':'disabled','left')}${btn('Reset','mix-tile-reset','btn-sm',chosen.length&&!preview?'':'disabled','refresh')}</div>${chosen.length?`<div class="word-preview">${e(responseText(q,chosen))}</div>`:''}`;}return `<p class="instruction">${t==='tf'?'Decide whether the statement is true or false.':'Select one answer. You can change it before submitting.'}</p><div class="answer-options" role="radiogroup" aria-labelledby="${preview?'preview-title-'+i:'question-title'}">${q.options.map((opt,j)=>`<button type="button" role="radio" aria-checked="${val===j}" tabindex="${val===j||(val==null&&j===0)?0:-1}" class="answer ${val===j?'selected':''}" data-action="answer" data-index="${j}" ${attr}><span class="answer-letter">${t==='tf'?(j===0?'T':'F'):LETTERS[j]}</span><span>${e(opt)}</span>${val===j?`<span class="answer-status">${icon('circleCheck')}</span>`:''}</button>`).join('')}</div>`;}
function refreshWrittenProgress(){const a=state.attempt;if(!a)return;let done=a.exam.questions.filter((q,i)=>completeAnswer(q,a.answers[i])).length,n=pct(done,a.exam.questions.length);const top=$('.exam-progress-top');if(top)top.innerHTML=`<span>${done} of ${a.exam.questions.length} answered</span><span>${n}%</span>`;let bar=$('.exam-page [role=progressbar]');if(bar){bar.setAttribute('aria-valuenow',n);bar.firstElementChild.style.width=n+'%';}let el=$(`.qnum[data-index="${a.index}"]`);if(el){let ok=completeAnswer(a.exam.questions[a.index],a.answers[a.index]);el.classList.toggle('answered',ok);el.setAttribute('aria-label',`Question ${a.index+1}${ok?', answered':''}${a.flags.includes(a.index)?', flagged':''}`);}if($('#write-status'))$('#write-status').textContent=completeAnswer(a.exam.questions[a.index],a.answers[a.index])?'Saved locally':'Not answered';if($('#write-count'))$('#write-count').textContent=String(a.answers[a.index]||'').length+' / 4000';}
function markAttemptResult(r){return head('Examination submitted.',awaiting(r)?'Your written answers are awaiting teacher marking. The current score is provisional.':'Your responses have been marked.','Result summary')+`<div class="result-hero"><div>${tag(awaiting(r)?'Awaiting marking':'Submitted',awaiting(r)?'yellow':'green')}<h2>${e(r.title)}</h2><p>${fmtPoints(r.earnedPoints)} / ${fmtPoints(r.maxPoints)} points · ${pendingCount(r)} awaiting marking${r.formal?' · '+getEvents(r).length+' integrity signals':''}</p></div><div class="result-score mono">${scoreOf(r)}<small>%</small>${awaiting(r)?'<div style="font-size:12px;letter-spacing:0">PROVISIONAL</div>':''}</div></div>${sheetStatusMarkup(r)}<section class="card ops-panel"><h2>${canReview(r)?'Answer review available':awaiting(r)?'Waiting for marking':'Answer review is locked'}</h2><p class="muted">${canReview(r)?'See your responses, feedback and accepted answers.':awaiting(r)?'A teacher or administrator will mark your written responses before final results.':'Answer review is hidden for timed exams.'}</p><div class="row-actions mt" style="justify-content:flex-start;flex-wrap:wrap">${canReview(r)?btn('Review answers','review','btn-dark',`data-id="${e(r.id)}"`):''}${btn('Back to results','nav','','data-page="results"')}</div></section>`;}
function mixedResultReview(r){return head('Review your answers',`${r.title} · ${r.marks?fmtPoints(r.earnedPoints)+' / '+fmtPoints(r.maxPoints)+' points':r.correct+' / '+r.total+' correct'} (${scoreText(r)}).`,'Answer review',btn('Back to results','nav','','data-page="results"','left'))+`<div class="exam-page">${r.questions.map((q,i)=>{let m=r.marks?.[i]||gradeQuestion(q,r.answers[i]),done=completeAnswer(q,r.answers[i]),ok=m.earned===m.max,status=m.pending?'Awaiting marking':!done?'Unanswered':ok?'Correct':m.earned>0?'Partial credit':'Incorrect',p=passageOf(r,q);return `<section class="card review-item"><div class="q-label">${tag('Question '+(i+1)+' · '+qTypes[qType(q)])} ${tag(status,ok?'green':m.pending||m.earned>0?'yellow':'red')} ${tag(fmtPoints(m.earned)+' / '+fmtPoints(m.max)+' pts')}</div>${p?`<details class="mixed-summary"><summary>${e(p.title||'Reading passage')}</summary><div class="reading-text">${e(p.text)}</div></details>`:''}<h3>${e(q.prompt)}</h3>${q.prefix?`<p class="sentence-prefix">${e(q.prefix)} …</p>`:''}<div class="mixed-guide">Your answer</div><div class="review-answer">${e(responseText(q,r.answers[i]))}</div><div class="mixed-guide">${isWritten(q)?'Model answer / accepted variants':'Correct answer'}</div><div class="review-answer">${e(keyText(q))}</div>${m.note?`<div class="explanation"><b>Teacher feedback:</b> ${e(m.note)}</div>`:''}${q.explanation?`<div class="explanation"><b>Explanation:</b> ${e(q.explanation)}</div>`:''}</section>`;}).join('')}</div>`;}


document.addEventListener('input',ev=>{let el=ev.target;if(el.id==='written-answer'&&page==='attempt'&&!modal&&state.attempt){let a=state.attempt;a.answers[a.index]=el.value.trim()?el.value:null;persist();refreshWrittenProgress();}});

render();tick();setInterval(tick,1000);
