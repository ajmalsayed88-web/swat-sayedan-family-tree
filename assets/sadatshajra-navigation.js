/* Shared SadatShajra navigation. Adds a consistent site header without replacing page content. */
(function(){
 const links=[
  ["Home","index.html"],["Family Tree","family-tree.html"],["Tree & View","family-tree-view.html"],
  ["Family Search","family-member-search.html"],["Search & Print","family-print.html"],
  ["History","ancestor-history.html"],["Events","events.html"]
 ];
 function mount(){
  if(document.querySelector(".ss-site-header")) return;
  const path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  const header=document.createElement("header");
  header.className="ss-site-header";
  const inner=document.createElement("div");inner.className="ss-header-inner";
  const brand=document.createElement("a");brand.className="ss-brand";brand.href="index.html";
  brand.innerHTML="<strong>SadatShajra</strong><span>Manglor Sayedan · Family Heritage</span>";
  const toggle=document.createElement("button");toggle.className="ss-menu-toggle";toggle.type="button";toggle.textContent="Menu";toggle.setAttribute("aria-expanded","false");
  const nav=document.createElement("nav");nav.className="ss-nav";nav.setAttribute("aria-label","Main navigation");
  links.forEach(([label,url])=>{const a=document.createElement("a");a.href=url;a.textContent=label;if(path===url)a.setAttribute("aria-current","page");nav.appendChild(a)});
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("ss-open");toggle.setAttribute("aria-expanded",String(open))});
  inner.append(brand,toggle,nav);header.appendChild(inner);
  document.body.insertBefore(header,document.body.firstChild);
  if(!document.querySelector(".ss-global-footer")){
   const footer=document.createElement("div");footer.className="ss-global-footer";
   footer.innerHTML="© 2026 SadatShajra · Manglor Sayedan Family Heritage · <a href=\"copyright.html\">Copyright &amp; Ownership</a>";
   document.body.appendChild(footer);
  }
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();