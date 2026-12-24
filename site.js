{
const b=document.querySelector('.menu'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
for(const box of document.querySelectorAll('.chartbox')){
 const set=k=>{box.dataset.stage=k;
  for(const t of box.querySelectorAll('.ctabs button'))t.setAttribute('aria-pressed',t.dataset.s===k);
  for(const p of box.querySelectorAll('.cnote p'))p.hidden=p.dataset.for!==k};
 for(const t of box.querySelectorAll('.ctabs button'))t.addEventListener('click',()=>set(t.dataset.s));
}
const f=document.getElementById('contact-form'),note=document.getElementById('form-note');
const EMAIL='info@himansuit.com';
if(f)f.addEventListener('submit',async e=>{e.preventDefault();
 const show=t=>{note.textContent=t;note.classList.add('show')};
 if(!f.checkValidity()){show('Please fill in your name, a valid email and a few words about the project.');return}
 const d=new FormData(f),ep=f.dataset.endpoint;
 if(ep){try{const r=await fetch(ep,{method:'POST',headers:{'Accept':'application/json'},body:d});
   if(r.ok){show('Thank you. We will reply within one working day.');f.reset();return}}catch(err){}
   show('Sorry, that did not send. Please email '+EMAIL+' or message us on WhatsApp.');return}
 const lines=['Name: '+d.get('name'),d.get('company')?'Company: '+d.get('company'):'','Email: '+d.get('email'),d.get('phone')?'Phone: '+d.get('phone'):'','Service: '+d.get('service'),'',d.get('message')].filter((x,i)=>x||i===5);
 const href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Project enquiry: '+d.get('service')+' - '+d.get('name'))+'&body='+encodeURIComponent(lines.join('\n'));
 show('Your email app should open with the message ready to send. If it does not, email '+EMAIL+' or message us on WhatsApp.');
 window.location.href=href;
});
}