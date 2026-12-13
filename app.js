const $=s=>document.querySelector(s),P=CONFIG.products,f=n=>n.toLocaleString("fr-FR")+" GNF",by=id=>P.find(p=>p.id===id);
let c={};try{c=JSON.parse(localStorage.getItem("oury_panier"))||{}}catch(e){}
for(const k in c)if(!by(k))delete c[k];
const wa=t=>"https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(t);
const total=()=>Object.entries(c).reduce((s,[k,q])=>s+by(k).prix*q,0);
const message=()=>Object.keys(c).length?"Bonjour Oury Pouthô !\n\nJe souhaite passer une commande :\n\n"+Object.entries(c).map(([k,q])=>`${by(k).nom} x${q} : ${f(by(k).prix*q)}.`).join("\n")+`\n\nTotal : ${f(total())}.\n\nMerci de me confirmer la disponibilité et les modalités de livraison.`:"Bonjour Oury Pouthô ! Je souhaite des informations.";
function draw(){try{localStorage.setItem("oury_panier",JSON.stringify(c))}catch(e){}
$("#count").textContent=Object.values(c).reduce((a,b)=>a+b,0);
$("#cart").innerHTML=`<button class="ib x" data-close aria-label="Fermer">✕</button><h2>Mon panier</h2>`+(Object.keys(c).length?Object.entries(c).map(([k,q])=>`<div class="line-item"><img src="${by(k).img}" alt=""><div><b>${by(k).nom}</b><br>${f(by(k).prix*q)}<div><button data-q="${k}" data-d="-1" aria-label="Moins">−</button> ${q} <button data-q="${k}" data-d="1" aria-label="Plus">+</button> <button data-del="${k}">Supprimer</button></div></div></div>`).join("")+`<p><b>Total : ${f(total())}</b></p><a class="btn" target="_blank" rel="noopener" href="${wa(message())}">Commander sur WhatsApp</a>`:`<p>Votre panier attend son premier bonnet.</p><a class="btn" href="boutique.html">Voir la boutique</a>`);
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(message());a.target="_blank";a.rel="noopener"})}
function grid(){const g=$("#grid");if(!g)return;const q=($("#q")?.value||"").toLowerCase(),k=$("#cat")?.value,s=+($("#sort")?.value||0);
const l=P.filter(p=>p.nom.toLowerCase().includes(q)&&(!k||p.cat===k));if(s)l.sort((a,b)=>(a.prix-b.prix)*s);
g.innerHTML=l.map(p=>`<article><button class="ph" data-see="${p.id}" aria-label="Voir ${p.nom}"><img src="${p.img}" alt="${p.nom}" loading="lazy"></button><h3>${p.nom}</h3><p class="price">${f(p.prix)}</p><button class="btn" data-add="${p.id}">Ajouter au panier</button></article>`).join("")||"<p>Aucun produit trouvé.</p>"}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(d.add){c[d.add]=Math.min(99,(c[d.add]||0)+1);draw();$("#fiche").close();$("#cart").showModal()}
if(d.q){c[d.q]=Math.min(99,c[d.q]+ +d.d);if(c[d.q]<1)delete c[d.q];draw()}
if(d.del){delete c[d.del];draw()}
if(d.see){const p=by(d.see);$("#fiche").innerHTML=`<button class="ib x" data-close aria-label="Fermer">✕</button><img src="${p.img}" alt="${p.nom}"><h2>${p.nom}</h2><p>${p.desc}</p><p class="price">${f(p.prix)}</p><button class="btn" data-add="${p.id}">Ajouter au panier</button>`;$("#fiche").showModal()}
if("close"in d)b.closest("dialog").close();
if(b.id==="open")$("#cart").showModal();
if(b.classList.contains("burger"))b.setAttribute("aria-expanded",$("header nav").classList.toggle("open"))});
["q","cat","sort"].forEach(i=>$("#"+i)?.addEventListener("input",grid));
$("#news").addEventListener("submit",async e=>{e.preventDefault();const i=e.target.querySelector("input"),o=e.target.querySelector("[role=status]");
if(!i.value||!i.checkValidity()){o.textContent="Saisissez une adresse e-mail valide.";return}
if(!CONFIG.newsletterEndpoint){o.textContent="L’inscription n’est pas encore disponible. Votre adresse n’a pas été enregistrée.";return}
try{const r=await fetch(CONFIG.newsletterEndpoint,{method:"POST",body:JSON.stringify({email:i.value})});if(!r.ok)throw 0;o.textContent="Merci, vous êtes inscrit."}catch(x){o.textContent="L’inscription a échoué. Réessayez plus tard."}});
$("#social").innerHTML=`<a data-wa href="#">WhatsApp</a> `+Object.entries(CONFIG.social).filter(x=>x[1]).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" ");
grid();draw();
