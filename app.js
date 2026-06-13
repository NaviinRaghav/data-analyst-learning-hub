
let all=[];
fetch('data/questions.json').then(r=>r.json()).then(d=>{all=d;render(d);});
function render(data){
document.getElementById('questions').innerHTML=data.map(q=>`
<div class="card"><h3>${q.question}</h3><p>${q.answer}</p><small>${q.skill}</small></div>`).join('');
}
document.getElementById('search').addEventListener('input',e=>{
const q=e.target.value.toLowerCase();
render(all.filter(x=>x.question.toLowerCase().includes(q)||x.answer.toLowerCase().includes(q)));
});
document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{
const s=b.dataset.skill;
render(s==='all'?all:all.filter(x=>x.skill===s));
});
