const $ = s => document.querySelector(s)
const icons = {
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 book:'M5 3h14v19l-7-5-7 5z', close:'M5 5l14 14M19 5 5 19',
 trend:'M2 18l7-7 4 4 9-10m-7 0h7v7',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 shuffle:'M2 6h3c6 0 8 12 14 12h3m-3-3 3 3-3 3M2 18h3q2 0 4-3m6-7q2-2 4-2h3m-3-3 3 3-3 3',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M3 5h18M3 12h18M3 19h18',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 type:'M3 7V4h18v3M12 4v16m-4 0h8',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 pen:'M3 3l13 3 3 8-5 5-8-3zM3 3l7 7m7 11 4-4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 calc:'M5 2h14v20H5zM8 6h8M9 11h.5m5 0h.5M9 15h.5m5 0h.5M9 18h.5m5 0h.5',
 doc:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4',
 percent:'M4 20 20 4M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 braces:'M9 3Q5 3 6 8q0 4-4 4 4 0 4 4-1 5 3 5M15 3q4 0 3 5 0 4 4 4-4 0-4 4 1 5-3 5',
 arrow:'M4 12h16m-6-6 6 6-6 6', link:'M10 14l4-4M8 10l-4 4a4 4 0 0 0 6 6l4-4M16 14l4-4a4 4 0 0 0-6-6l-4 4',
 frame:'M2 5h20v14H2zM6 10V8h3m6 8h3v-2',
 hash:'M4 9h17M3 15h17M10 3 7 21M17 3l-3 18',
 drop:'M12 2Q4 12 4 15a8 7 0 0 0 16 0Q20 12 12 2M8 15q0 3 3 3',
 text:'M3 19 9 4l6 15M5 14h8M21 19v-7m0 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
}
const icon = k => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="${['star','grid'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
let timer
function notice(msg){
 $('#toast').textContent=msg
 clearTimeout(timer)
 timer=setTimeout(()=>$('#toast').textContent='',2100)
}
async function copy(value){
 try { await navigator.clipboard.writeText(value); notice('Copied to clipboard') }
 catch { window.prompt('Copy this value',value) }
}
let saved=[]
try { saved=JSON.parse(localStorage.getItem('airyva-tools')||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<12) } catch {}
$('.saved b').textContent=saved.length

if($('.scene')){
 const themes=[
 '103B38 287D70 79C8AE FFE2AA FF925F','212646 454788 9896DB FFE0DD F48899',
 '162E49 255C90 62BCD3 FFF2CE F9BD64','421D32 95455D DA8477 FFF0B9 FFA74C',
 '132D26 35724B 9FCA71 FFF6CB E4CE67','271C50 5643AA BC85D9 FFEADA FF8072']
 const palette=i=>themes[i].split(' ').map(c=>'#'+c)
 let current=0, colors=palette(0)
 const scene=$('.scene'), template=scene.innerHTML
 function paint(){
  scene.innerHTML=template.replace(/#[A-F0-9]{6}/g,c=>colors[palette(0).indexOf(c)])
  $('.colors').innerHTML=colors.map(c=>`<button style="background:${c}" aria-label="Copy ${c}"><span>${c}</span></button>`).join('')
  if($('pre')) $('pre').textContent=':root {\n'+colors.map((c,i)=>'  --color-'+(i+1)+': '+c+';').join('\n')+'\n}'
 }
 function renderPalette(){
  paint()
  if(!$('#edit'))return
  $('#edit').innerHTML=colors.map((c,i)=>`<label>Color ${i+1}<input type="color" value="${c}"></label>`).join('')
  $('#edit').oninput=e=>{colors[[...document.querySelectorAll('#edit input')].indexOf(e.target)]=e.target.value.toUpperCase();paint()}
  $('.copy').onclick=()=>copy($('pre').textContent)
 }
 $('.colors').onclick=e=>copy(e.target.closest('button').textContent)
 $('.shuffle').onclick=()=>{current=(current+1)%themes.length; colors=palette(current);renderPalette()}
 renderPalette()
}
const number=n=>Number.isFinite(n)?Number(n.toFixed(5)).toLocaleString('en-US',{maximumFractionDigits:5}):'Undefined'
const groups=['All tools','Text','Design','Developer','Calculators']
const tools=[
 ['Word Counter',1,'doc','Count words, characters and estimated reading time as you type.',null,t=>{
 const n=t.trim()?t.trim().split(/\s+/).length:0
 return n+' words · '+Array.from(t).length+' characters · '+Math.ceil(n/220)+' min read'}],
 ['JSON Formatter',3,'braces','Check JSON syntax and format nested data with two-space indentation.',null,t=>JSON.stringify(JSON.parse(t),null,2)],
 ['Percentage Calculator',4,'percent','Find what a percentage of any amount comes to in seconds.',{'Percentage (%)':15,Amount:240},(p,a)=>number(p*a/100)],
 ['Case Converter',1,'text','Get uppercase, lowercase and title case versions of your text.',null,t=>[t.toUpperCase(),t.toLowerCase(),t.toLowerCase().replace(/(^|\s)\p{L}/gu,s=>s.toUpperCase())].join('\n')],
 ['Color Palette Generator',2,'drop','Explore landscape-inspired palettes and export five CSS colors.'],
 ['URL Encoder',3,'link','Escape spaces and special characters for use in a URL parameter.',null,encodeURIComponent],
 ['Aspect Ratio Calculator',2,'frame','Resize a design to a new width while keeping its proportions.',{Width:1920,Height:1080,'New width':800},(w,h,n)=>{if(Math.min(w,h,n)<=0)throw Error();return number(n)+' × '+number(n*h/w)+' px'}],
 ['Slug Generator',1,'hash','Turn a page title into a clean, hyphenated web address segment.',null,t=>t.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')],
 ['Percentage Change',4,'trend','Measure the relative increase or decrease between two values.',{'Original value':120,'New value':150},(a,b)=>{if(!a)throw Error();return (b>a?'+':'')+number((b-a)/Math.abs(a)*100)+'%'}],
 ['Base64 Encoder',3,'code','Convert Unicode text into a Base64 string for data transport.',null,t=>btoa(Array.from(new TextEncoder().encode(t),c=>String.fromCharCode(c)).join(''))],
 ['Pixels to REM',2,'pen','Translate pixel sizes into scalable CSS units using a root size.',{'Pixels':24,'Root font size':16},(a,b)=>{if(b<=0)throw Error();return number(a/b)+'rem'}],
 ['Discount Calculator',4,'calc','Calculate the final price and savings on a discounted purchase.',{'Price ($)':80,'Discount (%)':25},(a,b)=>{if(a<0||b<0||b>100)throw Error();return '$'+(a*(1-b/100)).toFixed(2)+' · Save $'+(a*b/100).toFixed(2)}]
]
if($('#library')){
 const layout=matchMedia('(max-width:760px)')
 const moveView=()=>$(layout.matches?'header .row':'.strip .row').append($('.view'))
 moveView();layout.onchange=moveView
 const cards=$('#cards'), search=$('input[type=search]'), modal=$('dialog')
 let group=0
 const badge=i=>`<span class="badge c${tools[i][1]}">${icon(tools[i][2])}</span>`
 $('#popular').innerHTML=[0,1,2,3].map(i=>`<button data-open="${i}">${badge(i)}<span>${tools[i][0]}<small>${groups[tools[i][1]]}</small></span>${icon('arrow')}</button>`).join('')
 $('#filters').innerHTML=groups.map((g,i)=>`<button>${icon(['all','type','pen','code','calc'][i])}${g}</button>`).join('')
 const tabs=[...$('#filters').children]
 function draw(){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',group===i))
  let count=0
  cards.innerHTML=tools.map(([name,g,k,desc],i)=>{
   if((group===-1?!saved.includes(i):group&&group!==g)||![name,groups[g],desc].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return ''
   count++
   return `<article><button data-open="${i}">${badge(i)}<strong>${name}</strong><span>${desc}</span><small>${groups[g]}${icon('arrow')}</small></button><button data-save="${i}" aria-label="Save ${name}" aria-pressed="${saved.includes(i)}">${icon('book')}</button></article>`
  }).join('')||'<p>No matching tools. <button id="reset">Show all tools</button></p>'
  $('h1').innerHTML=(group===-1?'Saved tools':'Tool library')+' <small>'+count+'</small>'
  $('.saved b').textContent=saved.length
 }
 function select(g){
  group=g;search.value='';draw()
  $('#library').scrollIntoView()
 }
 tabs.forEach((b,i)=>b.onclick=()=>select(i))
 search.oninput=draw
 const views=[...$('.view').children]
 views.forEach((b,i)=>b.onclick=()=>{
  cards.classList.toggle('list',!!i)
  views.forEach(v=>v.setAttribute('aria-pressed',b===v))
  $('#library').scrollIntoView()
 })
 function jump(hash){
  select(hash==='#saved'?-1:0)
  if(hash==='#search')search.focus({preventScroll:true})
 }
 for(const a of document.querySelectorAll('a[href$="#saved"],.find'))a.onclick=e=>{e.preventDefault();jump(a.hash)}
 document.addEventListener('click',e=>{
  if(e.target.id==='reset')select(0)
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-save')){
   const i=+b.dataset.save
   saved=saved.includes(i)?saved.filter(v=>v!==i):[...saved,i]
   try{localStorage.setItem('airyva-tools',JSON.stringify(saved))}catch{notice('Saved for this page only')}
   draw();$(`[data-save="${i}"]`)?.focus({preventScroll:true})
  }
  if(b.hasAttribute('data-open'))openTool(+b.dataset.open)
 })
 function openTool(i){
  if(i===4){location.href='./studio.html';return}
  const [name,,,description,fields,calculate]=tools[i]
  $('dialog h2').textContent=name
  const form=$('form'), result=$('output')
  form.innerHTML='<p>'+description+'</p>'+(fields?Object.entries(fields).map(([label,v])=>`<label>${label}<input required type="number" step="any" value="${v}"></label>`).join(''):'<label>Input<textarea rows="6" placeholder="Type or paste here…"></textarea></label>')
  if(i===1)$('textarea').value='{"name":"Airyva","tools":12}'
  function update(){
   try{
    if(!form.checkValidity())throw Error()
    result.textContent=calculate(...Array.from(form.elements,x=>fields?x.valueAsNumber:x.value))
    $('.copy').disabled=!result.textContent
   }catch{
    result.textContent=i===1?'Invalid JSON. Check quotes, commas and brackets.':i===11?'Enter a nonnegative price and a discount from 0 to 100.':'Check your numbers and use a nonzero base.'
    $('.copy').disabled=true
   }
  }
  form.oninput=update;form.onsubmit=e=>e.preventDefault()
  $('.copy').onclick=()=>copy(result.textContent)
  modal.append($('#toast'));update();modal.showModal();form.elements[0].focus()
 }
 $('dialog button').onclick=()=>modal.close()
 modal.onclose=()=>{document.body.append($('#toast')); $('form').replaceChildren();$('output').textContent='' }
 draw()
 if(['#library','#saved','#search'].includes(location.hash))requestAnimationFrame(()=>jump(location.hash))
}
