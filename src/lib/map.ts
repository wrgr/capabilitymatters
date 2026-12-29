/** Filter server-rendered readings and guides without requiring a remote search index. */
import {readNotebook} from './learning-notebook';

const search = document.querySelector<HTMLInputElement>('#guide-search')!;
const path = document.querySelector<HTMLSelectElement>('#guide-path')!;
const form = document.querySelector<HTMLFormElement>('#filters')!;
const buttons = [...form.querySelectorAll<HTMLButtonElement>('[data-type]')];
const allRows = [...document.querySelectorAll<HTMLElement>('.guide-list li')];
const size = 6;
let type='all', page=1;
const key='capability-learning-map';
const status=document.querySelector<HTMLElement>('#guide-count')!;

/** Treat punctuation and diacritics as optional in names such as I-PASS. */
function norm(text:string):string {
  return text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
}

const rows=allRows.map(row=>({
  row, words:norm([row.dataset.search,row.querySelector('h3')?.textContent,row.querySelector('p')?.textContent].join(' ')),
}));

/** Match IDs exactly so Case 15 never includes 150 or 155. */
function matches({row,words}:typeof rows[number],q:string):boolean {
  const d=row.dataset;
  if(type!=='all'&&d.kind!==type)return false;
  if(path.value!=='all'&&!d.path?.split(' ').includes(path.value))return false;
  const number=q.match(/^(?:(case|chapter|ch) *)?(\d+)$/);
  if(number)return (number[1]?.startsWith('ch')?d.chapter:d.case)===String(Number(number[2]));
  if(q==='cases'||q==='case')return d.kind==='case';
  if(['book','textbook','casebook'].includes(q))return d.book==='true';
  if(q==='i pass'||q==='ipass')return d.case==='15';
  const compact=words.replaceAll(' ','');
  return q.split(' ').every(word=>words.includes(word)||compact.includes(word));
}

function restore():void {
  const query=new URLSearchParams(location.search);
  let saved=new URLSearchParams();
  if(!['reset','type','q','path','page'].some(k=>query.has(k))) {
    try{saved=new URLSearchParams(sessionStorage.getItem(key)||'')}
    catch(error){console.warn('Map history unavailable',error)}
  }else saved=query;
  search.value=saved.get('q')||'';
  path.value=saved.get('path')||'all';
  if(!path.value)path.value='all';
  type=buttons.find(b=>b.dataset.type===saved.get('type'))?.dataset.type||'all';
  page=Math.max(1,parseInt(saved.get('page')||'1',10)||1);
}

function remember():void {
  const params=new URLSearchParams();
  if(search.value)params.set('q',search.value);
  if(path.value!=='all')params.set('path',path.value);
  if(type!=='all')params.set('type',type);
  if(page>1)params.set('page',String(page));
  try{sessionStorage.setItem(key,params.toString())}
  catch(error){console.warn('Map history unavailable',error)}
  history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
}

// Match each filter to the collection it actually describes.
function updateOptions():void {
  const chapters=document.querySelector<HTMLOptGroupElement>('#chapters')!;
  const topics=document.querySelector<HTMLOptGroupElement>('#topics')!;
  chapters.hidden=type!=='all'&&type!=='case';
  topics.hidden=type!=='all'&&type!=='activity'&&type!=='brief';
  path.hidden=type==='teach';
  path.options[0].text=type==='all'?'All chapters and topics':type==='case'?'All chapters':'All topics';
  if(path.selectedOptions[0]?.closest('optgroup')?.hidden)path.value='all';
}

function render():void {
  updateOptions();
  const q=norm(search.value);
  const results=rows.filter(row=>matches(row,q));
  const total=results.length;
  const pages=Math.ceil(total/size);
  page=Math.min(page,pages||1);
  const start=(page-1)*size;
  const showing=new Set(results.slice(start,start+size).map(item=>item.row));
  allRows.forEach(row=>row.hidden=!showing.has(row));
  form.toggleAttribute('data-active',!!q||type!=='all'||path.value!=='all'||page>1);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===type)));
  document.querySelectorAll<HTMLElement>('.mast [data-route]').forEach(link=>{
    if(link.dataset.route===(['activity','case','teach'].includes(type)?type:'map'))link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  status.textContent=total===0?'No matches':total===1?'1 result':`${start+1}–${start+showing.size} of ${total} resources`;
  document.querySelector<HTMLElement>('#no-guides')!.hidden=!!total;
  document.querySelector<HTMLElement>('#pager')!.hidden=pages<=1;
  document.querySelector<HTMLButtonElement>('#prev')!.disabled=page===1;
  document.querySelector<HTMLButtonElement>('#next')!.disabled=page>=pages;
  document.querySelector('#position')!.textContent=`Page ${page} of ${pages}`;
  remember();
}

function turn(delta:number):void {
  page+=delta;
  render();
  status.tabIndex=-1;
  status.focus({preventScroll:true});
  status.scrollIntoView({block:'start'});
}

/** Share search state across the handoff case, a guide and the map on return. */
export function startMap():void {
  const notebook=readNotebook();
  allRows.forEach(row=>{
    const indicator=row.querySelector('[data-reflection]');
    if(indicator&&row.dataset.id&&notebook[row.dataset.id])indicator.textContent='Reflection saved';
  });
  form.hidden=false;
  restore();
  render();
  form.addEventListener('submit',event=>{event.preventDefault();turn(0)});
  form.addEventListener('input',()=>{page=1;render()});
  form.addEventListener('reset',event=>{
    event.preventDefault();search.value='';type='all';path.value='all';page=1;render();search.focus();
  });
  buttons.forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type!;page=1;render()}));
  document.querySelector('#prev')!.addEventListener('click',()=>turn(-1));
  document.querySelector('#next')!.addEventListener('click',()=>turn(1));
}
