// personaldash.life demo: cards kept on this device only (localStorage). Nothing is sent anywhere.
(function(){'use strict';
var KEY='personaldash:cards',list=document.getElementById('cards'),form=document.getElementById('add'),empty=document.getElementById('empty');
if(!list||!form)return;
function load(){try{var a=JSON.parse(localStorage.getItem(KEY)||'null');return Array.isArray(a)?a.filter(function(c){return c&&typeof c.t==='string'}).map(function(c){return {t:c.t.slice(0,120),n:typeof c.n==='string'?c.n.slice(0,300):'',k:typeof c.k==='string'?c.k.slice(0,32):'Today',d:c.d===true}}):null}catch(e){return null}}
function save(c){try{localStorage.setItem(KEY,JSON.stringify(c));return true}catch(e){return false}}
function note(ok){var el=document.getElementById('dash-status');if(el)el.textContent=ok?'Saved in this browser.':'This browser could not save your changes. They will disappear if you reload.'}
var cards=load()||[{t:'Drink water',n:'8 glasses',k:'Health',d:false},{t:'Call the pharmacy',n:'Refill ready Friday',k:'Errands',d:false},{t:'Walk 20 minutes',n:'',k:'Health',d:true}];
function render(){list.innerHTML='';empty.hidden=cards.length>0;
 cards.forEach(function(c,i){var li=document.createElement('li');li.className='card'+(c.d?' done':'');
  var tag=document.createElement('span');tag.className='tag';tag.textContent=c.k||'Today';
  var h=document.createElement('h3');h.textContent=c.t;var p=document.createElement('p');p.textContent=c.n||'';
  var row=document.createElement('div');row.className='actions';
  var b1=document.createElement('button');b1.type='button';b1.className='btn ghost';b1.textContent=c.d?'Mark not done':'Mark done';b1.setAttribute('aria-label',(c.d?'Mark not done: ':'Mark done: ')+c.t);
  b1.onclick=function(){c.d=!c.d;note(save(cards));render()};
  var b2=document.createElement('button');b2.type='button';b2.className='btn ghost';b2.textContent='Remove';b2.setAttribute('aria-label','Remove: '+c.t);
  b2.onclick=function(){cards.splice(i,1);note(save(cards));render()};
  row.appendChild(b1);row.appendChild(b2);li.appendChild(tag);li.appendChild(h);if(c.n)li.appendChild(p);li.appendChild(row);list.appendChild(li)});}
form.addEventListener('submit',function(e){e.preventDefault();var t=form.querySelector('#c-title').value.trim();if(!t){form.querySelector('#c-title').focus();return}
 cards.unshift({t:t.slice(0,120),n:form.querySelector('#c-note').value.trim().slice(0,300),k:form.querySelector('#c-kind').value,d:false});var ok=save(cards);form.reset();render();note(ok);});
render();})();
