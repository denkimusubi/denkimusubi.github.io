const turn=document.querySelector('#turn');
turn?.addEventListener('click',()=>{
 const ok=turn.closest('.demo').classList.toggle('on');
 document.querySelector('#result').textContent=ok?'両方のAが点灯！ タップでもう一度':'中央をタップして、右下のAを点灯！';
 turn.setAttribute('aria-label',ok?'もう一度遊ぶ':'中央のパネルを右に90度回す');
});
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>{
 const g=document.querySelector('.gallery');
 g.scrollBy((g.firstElementChild.offsetWidth+18)*Number(b.dataset.dir),0)
});
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const p=b.nextElementSibling;
 try{await navigator.clipboard.writeText(p.textContent);b.textContent='コピー済み'}
 catch{const r=document.createRange();r.selectNodeContents(p);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='選択中・手動でコピー'}
 setTimeout(()=>b.textContent='コピー',3000)
});
document.querySelectorAll('video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(v!==o)o.pause()}))
