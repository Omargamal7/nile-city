// Generic ordered-token comparison. All words, roles, and labels are supplied by lesson settings.
;(()=>{
const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const def={before:[],after:[],actionIndex:-1,rolesBefore:[],rolesAfter:[],fromLabel:'',toLabel:'',actionLabel:'',hintLabel:'',mapping:[1,0,2]};
const row=(items,roles,active=-1)=>items.map((w,i)=>{
 const a=i===active?'button':'div',id=i===active?' id="sentenceAction" type="button" disabled':'';
 return '<'+a+id+' class="track-token'+(i===active?' track-action':'')+'"><span lang="ar" dir="rtl">'+esc(w)+'</span><small>'+esc(roles[i]||'')+'</small></'+a+'>';
}).join('');
const draw=(L,s)=>'<div class="track-board"><div class="track-heading">'+esc(s.fromLabel)+'</div><div class="track-row" dir="rtl">'+row(s.before,s.rolesBefore,s.actionIndex)+'</div><div class="track-bottom"><div class="track-empty">'+(s.actionIndex>=0?'<button type="button" class="track-fallback" onclick="document.getElementById(\'sentenceAction\')?.click()">'+esc(s.actionLabel)+'</button>':'')+'</div><div class="track-result" hidden><div class="track-heading">'+esc(s.toLabel)+'</div><div class="track-row" dir="rtl">'+row(s.after,s.rolesAfter)+'</div></div></div></div>';
const state=(L,on)=>{
 const result=L.one('.track-result'),empty=L.one('.track-empty'),action=L.one('#sentenceAction');
 result.hidden=!on;empty.hidden=on;
 if(action){action.disabled=on;action.classList.toggle('track-used',on)}
};
const move={from:'neutral',to:'revealed',ms:1050,play:(L,s)=>{
 const result=L.one('.track-result'),empty=L.one('.track-empty');result.hidden=false;empty.hidden=true;
 const before=L.all('.track-board > .track-row .track-token'),after=L.all('.track-result .track-token');
 return after.map((e,i)=>{const a=before[s.mapping[i]??i]?.getBoundingClientRect(),b=e.getBoundingClientRect();const dx=a?(a.x+a.width/2)-(b.x+b.width/2):0,dy=a?(a.y+a.height/2)-(b.y+b.height/2):-10;return [e,[{opacity:.35,transform:'translate('+dx+'px,'+dy+'px) scale(.9)'},{opacity:1,transform:'translate(0,0) scale(1)'}],0,1050]});
}};
scene('sentence-tracks',{set:def,things:['sentenceAction'],draw,states:{neutral:L=>state(L,false),revealed:L=>state(L,true)},moves:{reorder:move},cover:()=>'<svg viewBox="0 0 560 300" aria-hidden="true"><defs><linearGradient id="trck" x2="0" y2="1"><stop stop-color="#21384a"/><stop offset="1" stop-color="#101c2b"/></linearGradient></defs><rect width="560" height="300" rx="16" fill="url(#trck)"/><rect x="70" y="45" width="115" height="68" rx="13" fill="#fff6e0"/><rect x="222" y="45" width="115" height="68" rx="13" fill="#9bd9bb"/><rect x="374" y="45" width="115" height="68" rx="13" fill="#fff6e0"/><path d="M280 135v25m-15-11 15 16 15-16" fill="none" stroke="#ffd687" stroke-width="10" stroke-linecap="round"/><rect x="70" y="187" width="115" height="68" rx="13" fill="#9bd9bb"/><rect x="222" y="187" width="115" height="68" rx="13" fill="#fff6e0"/><rect x="374" y="187" width="115" height="68" rx="13" fill="#fff6e0"/></svg>'});
})();
