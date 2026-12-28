const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const saved=JSON.parse(localStorage.getItem('airdesk-preferences')||'{}');
const state={role:saved.role||'receiver',fps:saved.fps||60,quality:saved.quality||3,mode:saved.mode||'mirror',input:saved.input!==false};
function persist(){localStorage.setItem('airdesk-preferences',JSON.stringify(state))}
function updateRole(){ $$('.role-card').forEach(b=>b.classList.toggle('selected',b.dataset.role===state.role));const receiver=state.role==='receiver';$('#setupPanel h3').textContent=receiver?'Подготовь Windows-ПК':'Установи AirDesk Host';$('#setupDescription').textContent=receiver?'Чтобы принять изображение, установи AirDesk Host на Windows-ПК. Он захватывает экран и создаёт локальное подключение.':'На Windows-ПК установи AirDesk Host. Он будет отправлять изображение выбранного дисплея в локальную сеть.';$('#showSteps').textContent=receiver?'Инструкция по подключению':'Порядок запуска Host';$('#steps').classList.add('hidden');persist()}
$$('.role-card').forEach(b=>b.addEventListener('click',()=>{state.role=b.dataset.role;updateRole()}));
$('#fps').value=state.fps;$('#fpsValue').textContent=state.fps+' FPS';$('#fps').addEventListener('input',e=>{state.fps=+e.target.value;$('#fpsValue').textContent=state.fps+' FPS';persist()});
$('#quality').value=state.quality;const qualityNames={1:'Экономное',2:'Сбалансированное',3:'Высокое'};$('#qualityValue').textContent=qualityNames[state.quality];$('#quality').addEventListener('input',e=>{state.quality=+e.target.value;$('#qualityValue').textContent=qualityNames[state.quality];persist()});
$$('.choice').forEach(b=>{b.classList.toggle('active',b.dataset.mode===state.mode);b.addEventListener('click',()=>{state.mode=b.dataset.mode;$$('.choice').forEach(x=>x.classList.toggle('active',x===b));$('#modeNote').textContent=state.mode==='mirror'?'Повторяет изображение основного дисплея.':'Для расширения рабочего стола понадобится виртуальный дисплейный драйвер Windows.';persist()})});
$('#modeNote').textContent=state.mode==='mirror'?'Повторяет изображение основного дисплея.':'Для расширения рабочего стола понадобится виртуальный дисплейный драйвер Windows.';
$('#inputToggle').checked=state.input;$('#inputToggle').addEventListener('change',e=>{state.input=e.target.checked;persist()});
$('#showSteps').addEventListener('click',()=>$('#steps').classList.toggle('hidden'));
$('#menuToggle').addEventListener('click',()=>$('.nav-links').classList.toggle('open'));
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>$('.nav-links').classList.remove('open')));
updateRole();
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));