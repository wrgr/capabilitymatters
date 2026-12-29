/** Include the rendered site menu in independent lab hosts, leaving archived HTML intact. */
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {staticResources} from './build-resource-about.mjs';

/** @param {string} directory Astro output directory. @returns {void} */
export function addReadingNavigation(directory){
  const home=readFileSync(join(directory,'index.html'),'utf8');
  const mast=home.match(/<header class="mast site-nav">[\s\S]*?<\/header>/)?.[0];
  if(!mast)throw new Error('Shared navigation is missing');
  const nav=mast.replaceAll(' aria-current="page"','').replaceAll('data-route="activity"','data-route="activity" aria-current="page"');
  // A lab can also run in a tab inside another page. Only the outer page needs a menu.
  const header=nav+'<script>if(window.self!==window.top)document.currentScript.previousElementSibling.hidden=true;</script>';
  const files=[...staticResources.map(([file])=>file),'llm101/explorer/index.html','andon/index.html'];
  for(const file of files){
    const path=join(directory,file);
    let html=readFileSync(path,'utf8');
    if(html.includes('class="mast site-nav"'))continue;
    let styles='<link rel="stylesheet" href="/reading/navigation.css">';
    if(!html.includes('/accessibility/shared.css'))styles+='<link rel="stylesheet" href="/accessibility/shared.css">';
    if(!html.includes('/accessibility/preferences.js'))styles+='<script defer src="/accessibility/preferences.js"></script>';
    if(file==='andon/research-brief.html')html=html.replace('<p class="tag">','</head><body><p class="tag">');
    if(!html.includes('</head>')||!/<body\b/.test(html))throw new Error('Unknown lab layout '+file);
    const skip=html.match(/<a\b[^>]*class="skip(?:-link)?"[^>]*>[^<]*<\/a>/)?.[0]||'';
    html=html.replace(skip,'').replace('</head>',styles+'</head>').replace(/<body\b[^>]*>/,tag=>tag+skip+header);
    writeFileSync(path,html);
  }
}
