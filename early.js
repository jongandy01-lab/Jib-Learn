// Sends the early access form without leaving the page. Without it, the form still posts and comes back here.
(()=>{const f=document.getElementById('early'),say=document.getElementById('say'),b=f.querySelector('button');
const ok=()=>{f.classList.add('sent');say.textContent='You’re on the list. We’ll email you when your invite is ready.'+(f.news.checked?' We’ll send news, too.':'')};
if(location.search=='?sent')ok();if(location.search=='?again')say.textContent='That didn’t go through. Check the address, and try again.';
f.addEventListener('submit',async e=>{e.preventDefault();b.disabled=true;say.textContent='Adding you…';
try{const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:f.email.value,company:f.company.value,news:f.news.checked})}),d=await r.json().catch(()=>({}));
if(d.ok)return ok();say.textContent=d.why=='email'?'That address doesn’t look right. Check it, and try again.':d.why=='slow'?'Too many tries. Wait a minute, then try again.':'That didn’t go through. Try again in a minute.'}
catch{say.textContent='That didn’t go through. Check your connection, and try again.'}b.disabled=false})})();
