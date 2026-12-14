const menuButton=document.querySelector('.menu-toggle');const mobileMenu=document.querySelector('.mobile-nav');menuButton?.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('is-open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen')});document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false')}));const year=document.querySelector('#year');if(year)year.textContent=String(new Date().getFullYear());

// Formular: Versand über Web3Forms (E-Mail an ankauf@). Ohne gültigen Schlüssel wird nichts gesendet.
const form=document.querySelector('#ankauf-formular');
const status=document.querySelector('#form-status');
function zeige(text,art){if(!status)return;status.textContent=text;status.dataset.art=art||''}
form?.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!form.checkValidity()){form.reportValidity();zeige('Bitte die markierten Pflichtfelder ausfüllen.','fehler');return}
  const key=form.querySelector('[name=access_key]').value;
  if(!key||key==='ZUGANGSSCHLUESSEL'){zeige('Das Formular ist noch nicht freigeschaltet. Bitte schreiben Sie direkt an ankauf@jannkromminga.de.','fehler');return}
  const knopf=form.querySelector('button[type=submit]');knopf.disabled=true;zeige('Wird gesendet …','warten');
  try{
    const daten=Object.fromEntries(new FormData(form));delete daten.redirect;
    const antwort=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(daten)});
    const json=await antwort.json().catch(()=>null);
    if(antwort.ok&&json&&json.success){form.reset();window.location.href='danke.html';return}
    zeige('Das hat nicht geklappt. Bitte schreiben Sie direkt an ankauf@jannkromminga.de.','fehler');
  }catch(err){zeige('Keine Verbindung. Bitte später erneut versuchen oder direkt an ankauf@jannkromminga.de schreiben.','fehler')}
  finally{knopf.disabled=false}
});
