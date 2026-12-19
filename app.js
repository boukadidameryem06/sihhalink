const names={home:"Tableau de bord",rdv:"Mes rendez-vous",call:"Téléconsultation",docs:"Documents médicaux",doctors:"Trouver un médecin"};
const read=k=>JSON.parse(localStorage.getItem(k)||"[]"), save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let rdvs=read("sihha_rdv"), docs=read("sihha_docs");
const $=id=>document.getElementById(id);
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2500)}
function go(id){document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id===id));document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x.dataset.page===id));$("title").textContent=names[id];window.scrollTo(0,0)}
document.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>go(b.dataset.page));
document.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>go(b.dataset.goto));
function render(){ $("count-rdv").textContent=rdvs.length;$("count-docs").textContent=docs.length;$("rdv-list").innerHTML=rdvs.length?rdvs.map(r=>`<p><b>${r.specialty}</b> — ${r.date} à ${r.time} <small>(${r.mode})</small> <span class="muted">Demande de démonstration</span></p>`).join(""):"Aucune demande pour le moment.";$("doc-list").innerHTML=docs.length?docs.map(d=>`<p>▤ ${d.name} <small>${d.size}</small></p>`).join(""):"Aucun document sélectionné."}
$("date").min=new Date().toISOString().slice(0,10);
$("form").onsubmit=e=>{e.preventDefault();const d=$("date").value;if(d<new Date().toISOString().slice(0,10)){toast("Choisissez une date future.");return}rdvs.unshift({specialty:$("specialty").value,date:d,time:$("time").value,mode:$("mode").value});save("sihha_rdv",rdvs);render();e.target.reset();toast("Demande de démonstration enregistrée.")};
document.querySelectorAll("[data-specialty]").forEach(b=>b.onclick=()=>{go("rdv");$("specialty").value=b.dataset.specialty});
$("file").onchange=e=>{let f=e.target.files[0];if(!f)return;if(f.size>5*1024*1024){toast("Fichier supérieur à 5 Mo.");return}docs.unshift({name:f.name,size:(f.size/1024).toFixed(1)+" Ko"});save("sihha_docs",docs);render();$("file-msg").textContent="Fichier listé localement ; aucun envoi serveur.";toast("Fichier ajouté à la liste.")};
$("start").onclick=()=>{$("call-status").textContent="Simulation démarrée : aucun professionnel réel n'est connecté.";toast("Salle de consultation simulée.")};
$("end").onclick=()=>{$("call-status").textContent="Simulation terminée.";toast("Simulation quittée.")};
render();