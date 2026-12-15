const KEY='playDog.lesson01.v2';
const blank=()=>({current:1,repeats:{look:0,signal:0},understood:false,quiz:false,days:{}});
let state=blank();
try{const s=JSON.parse(localStorage.getItem(KEY)||'{}');state={...blank(),...s,repeats:{...blank().repeats,...s.repeats},days:{...s.days}}}catch{}
const $=(q)=>document.querySelector(q),$$=(q)=>[...document.querySelectorAll(q)];
const screens=$$('.screen'),TOTAL=screens.length;
let tt;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const notify=t=>{const e=$('[data-toast]');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2600)};
function paint(n){const c=$(`[data-counter="${n}"]`);c.innerHTML=Array.from({length:5},(_,i)=>`<i class="${i<state.repeats[n]?'done':''}"></i>`).join('');
 $(`[data-success="${n}"]`).textContent=state.repeats[n]===5?'🎉 5 із 5 — чудово!':`${state.repeats[n]} із 5`;
 $(`[data-unlock="${n}"]`).classList.toggle('locked',state.repeats[n]<5)}
function show(n,persist=true){n=Math.max(1,Math.min(TOTAL,n));state.current=n;if(persist)save();
 screens.forEach((s,i)=>s.classList.toggle('active',i+1===n));
 const p=Math.round(n/TOTAL*100);$('[data-step-label]').textContent=`Крок ${n} із ${TOTAL}`;$('[data-percent]').textContent=p+'%';$('[data-progress]').style.width=p+'%';scrollTo({top:0})}
function sync(){paint('look');paint('signal');$('[data-unlock="understood"]').classList.toggle('locked',!state.understood);$('[data-unlock="quiz"]').classList.toggle('locked',!state.quiz);$$('[data-day]').forEach(b=>b.checked=!!state.days[b.dataset.day]);updateDays()}
function updateDays(){const n=Object.values(state.days).filter(Boolean).length;$('[data-days-count]').textContent=`Виконано днів: ${n} із 7`}
$$('[data-next]').forEach(b=>b.onclick=()=>show(state.current+1));
$$('[data-back]').forEach(b=>b.onclick=()=>show(state.current-1));
$$('[data-repeat]').forEach(b=>b.onclick=()=>{const n=b.dataset.repeat;if(state.repeats[n]<5){state.repeats[n]++;save();paint(n);if(state.repeats[n]===5)notify('Супер! П’ять повторів є.')}else notify('Усі п’ять повторів уже відмічені.')});
$('[data-confirm]').onclick=()=>{state.understood=true;save();sync();notify('Чудово, їдемо далі.')};
$('[data-check-quiz]').onclick=()=>{const v=['q1','q2','q3','q4','q5'].map(n=>$(`input[name="${n}"]:checked`)?.value);const r=$('[data-quiz-result]');
 if(v.includes(undefined)){r.textContent='Обери відповідь на кожне запитання.';return}
 const ok=v.filter(x=>x==='1').length;state.quiz=true;save();sync();
 r.textContent=ok===5?'5 із 5 — ідеально! 🎉':`${ok} із 5 — добре! Підказки на попередніх кроках допоможуть, але можна рухатися далі.`};
$$('[data-day]').forEach(b=>b.onchange=()=>{state.days[b.dataset.day]=b.checked;save();updateDays()});
function restart(){state=blank();save();sync();show(1);$('[data-modal]').hidden=true;notify('Урок розпочато спочатку.')}
$$('[data-restart]').forEach(b=>b.onclick=e=>{e.preventDefault();restart()});
$('[data-resume]').onclick=()=>{$('[data-modal]').hidden=true;show(state.current,false)};
// якщо картинки Міні-Руни ще немає — показуємо заглушку
addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;
 if(i.dataset.fb&&!i.dataset.tried){i.dataset.tried=1;i.src=i.dataset.fb;return}
 const d=document.createElement('div');d.className='ph';d.textContent='Міні-Руна: '+(i.dataset.name||'');i.replaceWith(d)},true);
sync();show(state.current,false);
if(state.current>1){$('[data-resume-step]').textContent=`кроці ${state.current} із ${TOTAL}`;$('[data-modal]').hidden=false}
