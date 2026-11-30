import{l as e,n as t,o as n,u as r}from"./moneda.DsZ2l9Ky.js";var i=JSON.parse(document.getElementById(`date-doc`).textContent),a=i.et,o=t(),s=new URLSearchParams(location.search),c=s.get(`tip`)??`proforma`,l=s.get(`cod`)??i.demo[0].cod,u=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),d=t=>e(t,o,`EUR`,!0),f=e=>new Intl.DateTimeFormat(o===`en`?`en-GB`:o===`pt`?`pt-PT`:`ro-RO`,{timeZone:`UTC`}).format(new Date(`${e}T12:00:00Z`)),p=i.demo.find(e=>e.cod===l);try{let e=JSON.parse(localStorage.getItem(`vt-rezervare`)??`null`);e?.cod===l&&(p=e)}catch{}p??=i.demo[0];var m=i.pachete[p.slug],h=p.nume||i.client.nume,g=m.pret+(p.din===`OPO`?m.porto:0),_=[[`${a.pachet}: ${m.titlu}`,p.pers,g]];for(let e of p.excursii??[])m.excursii[e]&&_.push([`${a.excursie}: ${m.excursii[e].nume}`,p.pers,m.excursii[e].pret]);p.storno&&_.push([a.storno,1,Math.round(g*p.pers*5)/100]),p.medicala&&_.push([a.medicala,p.pers,Math.round(1.9*m.zile*100)/100]);var v=i.oras[p.din],y=n(p.data,m.nopti),b=`${new Date(p.creat).getUTCFullYear()}/${p.cod.slice(-4)}`,x=`
    <div class="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-6">
      <div>
        <p class="flex items-center gap-2.5"><span class="grid size-9 place-items-center rounded-full bg-accent text-white"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg></span><span class="leading-none"><span class="block text-[1.05rem] font-extrabold tracking-[-0.025em]">Victoria Tour</span><span class="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-3">Romania · Europe</span></span></p>
        <p class="mt-1 text-xs text-ink-3">Lisboa, Portugal · RNAVT nº [—] · NIF [—]<br>rezervari@victoriatour.pt · +40 729 492 969</p>
      </div>
      <div class="text-right">
        <h1>${u(i.titluri[c])}</h1>
        <p class="mt-1 text-xs text-ink-3">${u(a.nr)} ${u(c===`factura`?`FT `:c===`proforma`?`PF `:``)}${u(b)} · ${u(a.data)} ${u(f(p.creat))}</p>
      </div>
    </div>
    <div class="mt-5 grid gap-1 text-sm">
      <p><span class="text-ink-3">${u(a.client)}:</span> ${u(h)}</p>
      <p><span class="text-ink-3">${u(a.nif)}:</span> ${u(p.nif||i.client.nif)}</p>
      <p><span class="text-ink-3">${u(a.rezervare)}:</span> <span class="cifre">${u(p.cod)}</span></p>
    </div>`,S=()=>{let e=_.reduce((e,[,t,n])=>e+t*n,0);return`<table><thead><tr><th>${u(a.descriere)}</th><th class="dr">${u(a.cant)}</th><th class="dr">${u(a.pret)}</th><th class="dr">${u(a.valoare)}</th></tr></thead><tbody>
      ${_.map(([e,t,n])=>`<tr><td>${u(e)}</td><td class="dr">${t}</td><td class="dr">${d(n)}</td><td class="dr">${d(t*n)}</td></tr>`).join(``)}
      <tr><td colspan="3" class="dr font-medium">${u(a.total)}</td><td class="dr font-medium">${d(e)}</td></tr></tbody></table>`},C=()=>p.scadenta?`<p class="mt-4">${u(a.avans)}: <b>${d(p.azi)}</b> · ${u(a.platit)} ${u(f(p.creat))}<br>${u(a.rest)}: <b>${d(p.rest)}</b> · ${u(a.scadent)} ${u(f(p.scadenta))}</p>`:`<p class="mt-4">${u(a.integral)}: <b>${d(p.total)}</b> · ${u(a.platit)} ${u(f(p.creat))}</p>`,w=(e,t,n,i)=>`
    <div class="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-[10px] border border-line p-4">
      <div><p class="text-xs text-ink-3">${u(e)}</p><p class="cifre text-lg font-bold">${u(n.plecare)}</p></div>
      <div class="text-center text-xs text-ink-3">${u(r(i,o))}<br>${u(n.escala?n.escala[o]:``)}</div>
      <div class="text-right"><p class="text-xs text-ink-3">${u(t)}</p><p class="cifre text-lg font-bold">${u(n.sosire)}</p></div>
    </div>`,T=``;T=c===`proforma`||c===`factura`?`${S()}${C()}<p class="mt-6 text-xs text-ink-3">${u(a.iva)}</p>
      <p class="mt-1 text-xs text-ink-3">${u(c===`factura`?`${a.emisa} · ATCUD: JFV7K3M2-${p.cod.slice(-4)}`:a.proformaNota)}</p>`:c===`contract`?`
      <h2>1. ${u(a.partile)}</h2><p>${u(a.agentia)}: Victoria Tour, Lisboa, RNAVT nº [—]. ${u(a.turistul)}: ${u(h)}, NIF ${u(p.nif||i.client.nif)}.</p>
      <h2>2. ${u(a.obiect)}</h2><p>${u(m.titlu)}. ${u(a.plecare)}: ${u(v)}, ${u(r(p.data,o))}. ${u(a.intoarcere)}: ${u(r(y,o))}. ${u(a.cazare)}: ${u(m.hotel)}, ${u(m.masa)}. ${u(a.calatori)}: ${p.pers}.</p>
      <h2>3. ${u(a.pretPlata)}</h2>${S()}${C()}
      <h2>4. ${u(a.anulare)}</h2><p>${u(a.anulareText)}</p>
      <h2>5. ${u(a.raspundere)}</h2><p>${u(a.raspundereText)}</p>
      <p class="mt-8 rounded-[10px] bg-paper-2 p-4 text-xs text-ink-2">${u(a.acceptat)}: ${u(f(p.creat))} · ${u(h)} · ${u(p.email||i.client.email)}</p>`:c===`voucher`?`<div class="mt-6 grid gap-4 rounded-[12px] border-2 border-dashed border-line-2 p-5 sm:grid-cols-2">
      <p><span class="block text-xs text-ink-3">${u(a.cazare)}</span><b>${u(m.hotel)}</b><br>${u(m.loc)}</p>
      <p><span class="block text-xs text-ink-3">${u(a.masa)}</span>${u(m.masa)}</p>
      <p><span class="block text-xs text-ink-3">${u(a.checkin)}</span>${u(r(p.data,o))}</p>
      <p><span class="block text-xs text-ink-3">${u(a.checkout)}</span>${u(r(y,o))}</p>
      <p class="sm:col-span-2"><span class="block text-xs text-ink-3">${u(a.calatori)}</span>${u((p.calatori??[h]).join(`, `))}</p>
    </div><p class="mt-4 text-sm">${u(a.voucherNota)}</p>`:c===`bilete`?`<p class="mt-6 text-sm"><span class="text-ink-3">${u(a.pnr)}:</span> <b class="cifre tracking-[0.15em]">${u(p.cod.replace(/\W/g,``).slice(-6).toUpperCase())}</b></p>
      <h2>${u(a.zbor)} 1</h2>${w(v,m.aeroport,m.dus,p.data)}
      <h2>${u(a.zbor)} 2</h2>${w(m.aeroport,v,m.intors,y)}
      <p class="mt-4 text-xs text-ink-3">${u(a.bagaj)}</p>`:a.gdprText.map(e=>`<p class="mt-4">${u(e)}</p>`).join(``),document.querySelector(`[data-foaie]`).innerHTML=`${x}${T}<p class="mt-10 border-t border-line pt-4 text-xs text-ink-3">${u(a.auto)} · ${u(f(new Date().toISOString().slice(0,10)))}</p>`,document.title=`${i.titluri[c]} ${p.cod} · Victoria Tour`;