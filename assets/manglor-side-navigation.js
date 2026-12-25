/* Global navigation drawer. Existing administrator and deleted-member tools remain on family-tree.html. */
(()=>{
 const path=location.pathname.split("/").pop()||"index.html";
 const onTree=path==="family-tree.html";
 const icons={
 home:'<path d="m3 10 9-7 9 7v10h-6v-7H9v7H4V10Z"/>',
 tree:'<path d="M12 3v5m0 0H7m5 0h5M7 8v5m10-5v5M7 13H4m3 0h6m4 0h3M4 13v5m9-5v5m7-5v5"/>',
 view:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h4"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
 history:'<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
 events:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h7"/>',
 article:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v5h4M8 12h8m-8 4h8"/>',
 login:'<path d="M10 17l5-5-5-5m5 5H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
 admin:'<path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="m9 12 2 2 4-4"/>',
 deleted:'<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>'
 };
 const link=(href,label,icon,action)=>'<a href="'+href+'" data-action="'+(action||"")+'" '+(path===href?'aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[icon]+'</svg><span>'+label+'</span></a>';
 const trigger=document.createElement("button");trigger.className="ms-menu-trigger";trigger.type="button";trigger.setAttribute("aria-label","Open navigation menu");trigger.setAttribute("aria-expanded","false");trigger.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'; 
 const backdrop=document.createElement("div");backdrop.className="ms-side-backdrop";
 const panel=document.createElement("aside");panel.className="ms-side-panel";panel.id="msSidePanel";panel.setAttribute("aria-label","Main navigation");panel.setAttribute("aria-hidden","true");
 panel.innerHTML='<div class="ms-side-head"><div><div class="ms-side-brand">Manglor Sadat</div><div class="ms-side-tag">Preserving lineage · Honouring legacy</div></div><button class="ms-side-close" type="button" aria-label="Close menu">×</button></div>'+
 '<div class="ms-side-label">Explore</div><nav class="ms-side-links">'+
 link("index.html","Home","home")+link("family-tree.html","Family Tree","tree")+link("family-tree-view.html","Family Tree View","view")+link("family-print.html","Family Search & Print","search")+link("ancestor-history.html","Ancestor History","history")+link("events.html","Events","events")+link("articles.html","Articles","article")+
 '</nav><div class="ms-side-label">Account & management</div><nav class="ms-side-links">'+
 link(onTree?"#admin-login":"family-tree.html?panelAction=login","Login","login","login")+
 link(onTree?"#admin-panel":"family-tree.html?panelAction=admin","Administration","admin","admin")+
 link(onTree?"#deleted-data":"family-tree.html?panelAction=deleted","Deleted Data","deleted","deleted")+
 '</nav><div class="ms-side-foot">Manglor Sadat · Family Heritage</div>';
 const open=()=>{document.body.classList.add("ms-side-open");trigger.setAttribute("aria-expanded","true");panel.setAttribute("aria-hidden","false");panel.querySelector(".ms-side-close").focus()};
 const close=()=>{document.body.classList.remove("ms-side-open");trigger.setAttribute("aria-expanded","false");panel.setAttribute("aria-hidden","true");trigger.focus()};
 trigger.addEventListener("click",open);backdrop.addEventListener("click",close);panel.querySelector(".ms-side-close").addEventListener("click",close);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("ms-side-open"))close()});
 panel.addEventListener("click",e=>{const a=e.target.closest("a[data-action]");if(!a)return;const action=a.dataset.action;if(!action)return;e.preventDefault();close();if(action==="login"&&!onTree&&typeof window.openHomepageLogin==="function"){window.openHomepageLogin();return}if(onTree){if(action==="login")dashboardGo("login");if(action==="admin")dashboardGo("admin");if(action==="deleted"){if(!isAdmin){dashboardGo("login")}else loadRecentlyDeleted()}}else location.href=a.href});
 document.body.append(trigger,backdrop,panel);
 if(onTree){const requested=new URLSearchParams(location.search).get("panelAction");if(requested){Promise.resolve(window.__familyTreeReady).then(()=>{if(requested==="admin")dashboardGo("admin");else if(requested==="deleted"){if(isAdmin)loadRecentlyDeleted();else dashboardGo("login")}})}const old=document.querySelector(".dashboard-toggle");if(old)old.style.display="none";const b=document.createElement("span");b.id="admin-login";b.style.cssText="position:relative;top:-90px";document.body.append(b);const d=document.createElement("span");d.id="admin-panel";d.style.cssText="position:relative;top:-90px";document.body.append(d);const x=document.createElement("span");x.id="deleted-data";x.style.cssText="position:relative;top:-90px";document.body.append(x)}
 const css=document.createElement("link");css.rel="stylesheet";css.href="assets/manglor-side-navigation.css";document.head.appendChild(css);
})();
