const $=s=>document.querySelector(s), main=$('main')
const sections={attention:'Attention mechanisms',techniques:'Transformer techniques',cache:'KV-cache optimizations'}
const colors={attention:'#ff896c',techniques:'#b399ff',cache:'#64d6be'}
const keys=Object.keys(sections)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const unique=list=>[...new Set(list)]
const render=(list,fn)=>list.map(fn).join('')
const find=id=>items.find(x=>x.id===id)
let items=[],chosen=[],route,params
const matches=(x,q)=>q.toLowerCase().trim().split(/\s+/).every(word=>x.search.includes(word))
const anchor=x=>`<a class="link" href="#${x.id}">${x.name}</a>`
const search=(placeholder='Search all techniques…',value='')=>`<label class="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg><input type="search" value="${esc(value)}" aria-label="Search" placeholder="${placeholder}"><kbd>/</kbd></label>`
function suggest(add=false){
 const input=$('.search input'),box=$('#results')
 function show(){
 const list=items.filter(x=>matches(x,input.value)&&(!add||!chosen.includes(x.id))).slice(0,8)
 box.innerHTML=render(list,x=>`<a href="#${x.id}" ${add?'data-pick="'+x.id+'"':''}>${x.name}<small>${x.family}</small></a>` )||'<p>No matches found</p>'
 if(!add)box.innerHTML+=`<a href="#catalog?q=${encodeURIComponent(input.value)}">See all results →</a>`
 box.hidden=false
 }
 input.oninput=input.onfocus=show
 input.onkeydown=e=>{
 if(e.key==='Enter')box.querySelector('a')?.click()
 if(e.key==='ArrowDown'){e.preventDefault();box.querySelector('a')?.focus()}
 }
 box.parentElement.onfocusout=e=>{if(!box.parentElement.contains(e.relatedTarget))box.hidden=true}
}
function home(){
 main.innerHTML=`<h1>Transformer, Visualized</h1><div class="lookup">${search()}<div id="results" hidden></div></div>${collections()}`
 suggest()
}
function collections(){
 return `<div class="row heading"><h2>Explore the catalog</h2><a href="#catalog">View all ${items.length} →</a></div><div class="grid">${render(keys,k=>`<a class="panel ${k}" href="#${k}"><h3>${sections[k]}</h3>${items.filter(x=>x.key===k).length} entries →</a>`)}</div>`
}
function catalog(){
 const data=items.filter(x=>route==='catalog'||x.key===route)
 function select(id,title,values){
 return `<select aria-label="${title}" id="${id}"><option value="">${title}</option>${render(values,v=>`<option ${params.get(id)===String(v)?'selected':''}>${v}</option>`)}</select>`
 }
 const families=unique(data.map(x=>x.family))
 main.innerHTML=`<div class="eyebrow"><a href="#home">Home</a> / <a href="#catalog">Catalog</a></div>
 <h1>${sections[route]||'All techniques'}</h1>
 <div class="filters">${search('Search this catalog…',params.get('q')||'')}
 ${select('family','All families',families)}${select('year','All years',unique(data.map(x=>x.year)).sort().reverse())}
 ${select('model','All adopters',unique(data.flatMap(x=>x.adopters)).sort())}${select('sort','Default order',['Newest','Oldest','A–Z'])}
 <a href="#${route}">Reset</a></div><p id="total" aria-live="polite"></p>
 <div class="layout"><aside><a href="#catalog">All techniques</a>${render(keys,k=>`<a class="${k} link" href="#${k}">${sections[k]}</a>`)}</aside><div id="cards"></div></div>`
 function update(){
 const q=$('input').value, family=$('#family').value,year=$('#year').value,model=$('#model').value,sort=$('#sort').value
 const p=new URLSearchParams()
 Object.entries({q,family,year,model,sort}).forEach(([k,v])=>{if(v)p.set(k,v)})
 history.replaceState(null,'','#'+route+(p.size?'?'+p:''))
 let list=data.filter(x=>matches(x,q)&&(!family||x.family===family)&&(!year||x.year==year)&&(!model||x.adopters.includes(model)))
 if(sort)list.sort((x,y)=>sort==='A–Z'?x.name.localeCompare(y.name):(sort==='Newest'?-1:1)*(x.year-y.year))
 $('#total').textContent=list.length+' results'+(sort?' · sorted within families':'')
 $('#cards').innerHTML=render(unique(list.map(x=>x.family)),f=>`<h2>${f}</h2><div class="grid two">${render(list.filter(x=>x.family===f),card)}</div>`)||'<h2>No matches</h2><p>Try fewer filters or a shorter search.</p>'
 }
 $('.filters').oninput=update;update()
}
function pick(x){
 const active=chosen.includes(x.id)
 return `<button data-pick="${x.id}" aria-pressed="${active}" ${!active&&chosen.length===4?'disabled':''}>${active?'✓ Added':chosen.length===4?'Compare full':'+ Compare'}</button>`
}
function card(x){
 return `<article class="panel ${x.key}"><small>${x.year} · ${x.adopters.join(', ')}</small><h3><a href="#${x.id}">${x.name}</a></h3><p>${x.intuition}</p>${pick(x)}</article>`
}
const fields={intuition:'Intuition',formula:'Formula',complexity:'Time & memory',state:'KV state / token',tradeoff:'Tradeoff',adopters:'Adopters & implementations',notes:'Implementation',source:'Source'}
function field(x,k){
 if(k==='source')return `<a class="link" href="${x.source}" target="_blank" rel="noopener">Read source ↗</a>`
 if(k==='formula')return `<math display="block"><mrow>${render(x.formula.split(/([=+−·⊙≈∪])/),s=>s.length===1?`<mo>${s}</mo>`:`<mtext>${esc(s)}</mtext>`)}</mrow></math>`
 return k==='adopters'?x.adopters.join(', '):x[k]
}
function detail(x){
 const group=items.filter(i=>i.key===x.key&&i.family===x.family),index=group.indexOf(x)
 const related=group.filter(i=>i!==x&&Math.abs(group.indexOf(i)-index)!==1).slice(0,3)
 main.innerHTML=`<div class="eyebrow"><a href="#${x.key}">${sections[x.key]}</a> / <a href="#${x.key}?family=${encodeURIComponent(x.family)}">${x.family}</a> / ${x.year}</div>
 <h1>${x.name}</h1><p class="lead">${x.intuition}</p>${pick(x)}
 <div class="detail">${render(Object.keys(fields).slice(1),k=>`<section class="${k}"><h3>${fields[k]}</h3>${field(x,k)}</section>`)}</div>
 <details><summary>Notation and assumptions</summary><p>n tokens, d model width, h heads, g KV groups, dₖ head width, w window or visited keys, r rank, B block size, b bytes per element, L layers. Costs describe the main operation. KV counts are elements per layer per token unless marked otherwise. Dense scores assume explicit storage. Adopters include reference implementations.</p></details>
 <h2>Related techniques</h2><div class="tags">${render(related,anchor)}</div>
 <div class="row heading">${index?'<span>← '+anchor(group[index-1])+'</span>':'<span></span>'}${index<group.length-1?'<span>'+anchor(group[index+1])+' →</span>':''}</div>`
}
function compare(){
 const list=chosen.map(find)
 main.innerHTML=`<div class="eyebrow">Side by side · ${list.length} / 4</div><h1>Compare techniques</h1>
 ${list.length<4?`<div class="lookup">${search('Find a technique to add…')}<div id="results" hidden></div></div>`:''}
 ${list.length?`<div class="scroll" tabindex="0"><table><thead><tr><th>Technique</th>${render(list,x=>`<th class="${x.key}">${anchor(x)} · ${x.year}<br><button data-pick="${x.id}">Remove</button></th>`)}</tr></thead><tbody>${render(Object.keys(fields),k=>`<tr><th>${fields[k]}</th>${render(list,x=>`<td>${field(x,k)}</td>`)}</tr>`)}</tbody></table></div>`:'<p>Try comparing <button id="example">MLA, GQA and sliding window →</button></p>'}`
 if(list.length<4)suggest(true)
 if(!list.length)$('#example').onclick=()=>{chosen=items.filter(x=>/\(MLA\)|\(GQA\)|^Sliding window/.test(x.name)).map(x=>x.id);sync()}
}
function sync(){
 localStorage.setItem('comparison',JSON.stringify(chosen))
 $('#number').textContent=chosen.length||''
 if(route==='compare')compare()
 else document.querySelectorAll('[data-pick]').forEach(b=>b.outerHTML=pick(find(b.dataset.pick)))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pick]')
 if(!b)return
 e.preventDefault()
 const id=b.dataset.pick
 if(chosen.includes(id))chosen=chosen.filter(i=>i!==id)
 else if(chosen.length<4)chosen.push(id)
 sync()
 if(route!=='compare')document.querySelector('[data-pick="'+id+'"]')?.focus()
})
document.onkeydown=e=>{
 if(e.key==='Escape'&&$('#results'))$('#results').hidden=true
 if(e.key==='/'&&!e.target.matches('input,select')){
 e.preventDefault()
 if($('.search input'))$('.search input').focus()
 else location.hash='catalog'
 }
}
function draw(){
 let [path,query]=location.hash.slice(1).split('?')
 route=path||'home';params=new URLSearchParams(query)
 const x=find(route), isCatalog=keys.includes(route)||route==='catalog'
 main.className='wrap '+(x?.key|| (isCatalog&&route!=='catalog'?route:''))
 document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('active',el.hash==='#'+(isCatalog||x?'catalog':route)))
 if(x)detail(x)
 else if(isCatalog)catalog()
 else if(route==='compare')compare()
 else if(route==='visuals')visuals()
 else home()
 document.title=route==='home'?'Transformer, Visualized':$('h1').textContent+' · Transformer, Visualized'
 main.focus({preventScroll:true});scrollTo(0,0)
}
Promise.all(keys.map(async key=>(await (await fetch('./data/'+key+'.json')).json()).map(x=>({...x,key,search:[x.name,x.family,x.intuition,...x.adopters].join(' ').toLowerCase()})))).then(groups=>{
 items=groups.flat()
 chosen=JSON.parse(localStorage.getItem('comparison')||'[]').filter(find).slice(0,4)
 $('#number').textContent=chosen.length||''
 window.onhashchange=draw;draw()
}).catch(e=>{main.textContent='Could not open the catalog. Reload to try again.';console.error(e)})
