const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
let language='ne';
document.getElementById('langToggle').addEventListener('click',()=>{
  language=language==='ne'?'en':'ne';
  document.documentElement.lang=language;
  document.querySelectorAll('[data-ne][data-en]').forEach(el=>{el.innerHTML=el.dataset[language];});
  document.getElementById('langToggle').textContent=language==='ne'?'EN':'नेपाली';
});
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const service=document.getElementById('service').value;
  const message=document.getElementById('message').value.trim();
  const body=`नमस्कार, मेरो नाम ${name} हो।\\nसेवा: ${service}\\nसन्देश: ${message || 'मलाई थप जानकारी चाहिएको छ।'}`;
  window.open('https://wa.me/9779846200086?text='+encodeURIComponent(body),'_blank','noopener');
});
