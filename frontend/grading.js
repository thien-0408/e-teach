const pct=(n,d)=>d?Math.round(n/d*100):0;
const qType=q=>q.type||'mcq';
const pointsOf=q=>Number.isFinite(+q.points)&&+q.points>0?+q.points:1;
const isWritten=q=>['rewrite','short'].includes(qType(q));
const normText=x=>String(x??'').normalize('NFKC').trim().replace(/\s+/g,' ').replace(/[’‘]/g,"'").toLowerCase().replace(/\s+([,.!?;:])/g,'$1');
const acceptedOf=q=>Array.isArray(q.accepted)?q.accepted:[];
const completeAnswer=(q,a)=>qType(q)==='rearrange'?Array.isArray(a)&&a.length===q.tokens.length:isWritten(q)?typeof a==='string'&&!!a.trim():Number.isInteger(a);
function gradeQuestion(q,a){let max=pointsOf(q),done=completeAnswer(q,a);if(!done)return {earned:0,max,pending:false,note:''};if(isWritten(q)){if(q.marking==='auto')return {earned:acceptedOf(q).some(v=>normText(v)===normText(a))?max:0,max,pending:false,note:''};return {earned:0,max,pending:true,note:''};}let ok=qType(q)==='rearrange'?a.every((v,i)=>q.tokens[v]===q.tokens[i]):a===q.correct;return {earned:ok?max:0,max,pending:false,note:''};}
function updateMarkTotals(r){r.earnedPoints=r.marks.reduce((s,m)=>s+m.earned,0);r.maxPoints=r.marks.reduce((s,m)=>s+m.max,0);r.correct=r.marks.filter(m=>!m.pending&&Math.abs(m.earned-m.max)<1e-9).length;r.score=pct(r.earnedPoints,r.maxPoints);}
