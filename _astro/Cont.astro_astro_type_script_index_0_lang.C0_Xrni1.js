import{d as e,i as t,n,s as r,t as i}from"./moneda.Doexjw10.js";var a=JSON.parse(document.getElementById(`date-cont`).textContent),o=a.t,s=n(),c=e=>t(e,Math.round(e*100)%100!=0),l=t=>new Intl.DateTimeFormat(e[s],{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}).format(new Date(`${t}T12:00:00Z`)),u=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),d=[...a.demo],f=null;try{let e=JSON.parse(localStorage.getItem(`vt-rezervare`)??`null`);e&&a.pachete[e.slug]&&(f={...e,nou:!0},d=[f,...d],e.prenume&&(document.querySelector(`[data-salut]`).textContent=o.salut.replace(`{nume}`,e.prenume)))}catch{}var p=new Set(JSON.parse(localStorage.getItem(`vt-rest-platit`)??`[]`)),m=e=>Math.max(0,Math.ceil((Date.parse(`${e}T12:00:00Z`)-Date.now())/864e5)),h=e=>e.scadenta===null||e.restPlatit||p.has(e.cod),g=(e,t)=>`${a.urlDoc}?tip=${e}&cod=${encodeURIComponent(t)}`;function _(){let e=document.querySelector(`[data-panou="rezervari"]`);e.innerHTML=``;for(let t of d){let n=a.pachete[t.slug],i=h(t),d=document.createElement(`article`);d.className=`overflow-hidden rounded-[12px] border border-line bg-white`,d.innerHTML=`
        ${t.nou?`<p class="bg-accent-soft px-5 py-2 text-xs font-medium text-accent">${u(o.ultima)}</p>`:``}
        <div class="grid gap-5 p-5 md:grid-cols-[180px_1fr_auto] md:items-start">
          <img src="${n.foto}" alt="" width="180" height="120" class="aspect-[3/2] w-full rounded-[8px] object-cover md:w-[180px]">
          <div class="min-w-0">
            <div class="flex flex-wrap gap-2">
              <span class="stare stare-ok">${u(o.confirmata)}</span>
              <span class="stare ${i?`stare-ok`:`stare-avans`}">${u(i?o.platita:o.avansPlatit)}</span>
              <span class="stare stare-gri">${u(o.viitoare.replace(`{n}`,String(m(t.data))))}</span>
            </div>
            <h2 class="mt-3 text-lg font-bold tracking-[-0.02em]"><a class="hover:text-accent" href="${n.url}">${u(n.titlu)}</a></h2>
            <p class="mt-1 text-sm text-ink-3">${u(a.oras[t.din])} · ${u(r(t.data,n.nopti,s))} · ${u(t.pers===1?o.calator1:o.calatoriN.replace(`{n}`,t.pers))}</p>
            <p class="mt-1 text-xs text-ink-3">${u(o.cod)}: <span class="cifre text-ink">${u(t.cod)}</span></p>
          </div>
          <div class="text-left md:text-right">
            <p class="text-xs text-ink-3">${u(o.total)}</p>
            <p class="cifre text-xl font-extrabold">${c(t.total)}</p>
          </div>
        </div>
        <ol class="grid border-t border-line text-sm sm:grid-cols-2">
          <li class="flex items-center justify-between gap-3 px-5 py-3.5 sm:border-r sm:border-line">
            <span><span class="block font-medium">${u(t.scadenta===null?o.integral:o.avans)}</span><span class="text-xs text-ink-3">${u(o.platitPe.replace(`{data}`,l(t.creat)))}</span></span>
            <span class="flex items-center gap-2"><span class="cifre font-medium">${c(t.azi)}</span><span class="stare stare-ok">${u(o.platit)}</span></span>
          </li>
          ${t.scadenta===null?``:`<li class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 sm:border-t-0">
            <span><span class="block font-medium">${u(o.restEticheta)}</span><span class="text-xs text-ink-3">${u((i?o.platitPe:o.scadent).replace(`{data}`,l(t.scadenta)))}</span></span>
            <span class="flex items-center gap-2"><span class="cifre font-medium">${c(t.rest)}</span>${i?`<span class="stare stare-ok">${u(o.platit)}</span>`:`<button type="button" class="btn btn-accent min-h-[36px] px-3 text-xs" data-plateste="${u(t.cod)}">${u(o.platesteRest)}</button>`}</span>
          </li>`}
        </ol>`,e.append(d)}let t=document.querySelector(`[data-tabel-plati]`);t.innerHTML=``;let n=142;for(let e of d){let r=a.pachete[e.slug],i=[[e.scadenta===null?o.integral:o.avans,e.creat,e.azi,!0]];e.scadenta!==null&&i.push([o.restEticheta,e.scadenta,e.rest,h(e)]);for(let[a,s,d,f]of i){let i=document.createElement(`tr`),p=`FT ${new Date(s).getUTCFullYear()}/${n--}`;i.innerHTML=`
          <td><span class="block font-medium">${u(r.titlu)}</span><span class="text-xs text-ink-3">${u(e.cod)} · ${u(a)}</span></td>
          <td class="text-ink-2">${u(l(s))}</td>
          <td class="cifre font-medium">${c(d)}</td>
          <td><span class="stare ${f?`stare-ok`:`stare-avans`}">${u(f?o.platit:o.scadent.replace(`{data}`,l(s)))}</span></td>
          <td class="text-right">${f?`<a class="link-accent text-sm" href="${g(`factura`,e.cod)}">${u(o.documente.factura)} ${u(p)}</a>`:``}</td>`,t.append(i)}}let f=document.querySelector(`[data-lista-documente]`);f.innerHTML=``;for(let e of d){let t=a.pachete[e.slug],n=m(e.data)<=7,r=[[`proforma`,!0],[`factura`,!0],[`contract`,!0],[`gdpr`,!0],[`bilete`,n],[`voucher`,n]],i=document.createElement(`div`);i.innerHTML=`<h2 class="font-bold">${u(t.titlu)} <span class="text-sm font-normal text-ink-3">· ${u(e.cod)}</span></h2>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">${r.map(([t,n])=>`<li class="flex items-center justify-between gap-3 rounded-[10px] border border-line px-4 py-3">
              <span class="flex min-w-0 items-center gap-3"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="shrink-0 ${n?`text-accent`:`text-ink-4`}"><path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8Z"/><path d="M14 3.5V8h4.5"/></svg>
              <span class="min-w-0"><span class="block truncate text-sm font-medium ${n?``:`text-ink-3`}">${u(o.documente[t])}</span><span class="block text-xs text-ink-3">${u(n?o.gen:o.laPlecare)}</span></span></span>
              ${n?`<a class="link-accent shrink-0 text-sm" href="${g(t,e.cod)}">${u(o.deschide)}</a>`:``}
            </li>`).join(``)}</ul>`,f.append(i)}document.querySelectorAll(`[data-plateste]`).forEach(e=>e.addEventListener(`click`,()=>{p.add(e.dataset.plateste);try{localStorage.setItem(`vt-rest-platit`,JSON.stringify([...p]))}catch{}_()})),i()}var v=[...document.querySelectorAll(`[data-tab]`)];v.forEach(e=>e.addEventListener(`click`,()=>{v.forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),document.querySelectorAll(`[data-panou]`).forEach(t=>t.hidden=t.dataset.panou!==e.dataset.tab)}));var y=()=>{location.hash===`#documente`&&v.find(e=>e.dataset.tab===`documente`)?.click()};addEventListener(`hashchange`,y),y(),document.querySelector(`[data-form-date]`)?.addEventListener(`submit`,e=>{e.preventDefault(),document.querySelector(`[data-salvat]`)?.classList.remove(`hidden`)}),document.addEventListener(`vt:moneda`,_),_();