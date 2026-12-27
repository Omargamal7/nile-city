// Reusable school-English card map. The calling lesson supplies all labels and card text; no curriculum or answers in this file.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rect=(x,y,w,h,fill,stroke='none',r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const text=(x,y,v,fs,c='#eaf9f5',anchor='start')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'" font-size="'+fs+'" font-family="system-ui,sans-serif" font-weight="650">'+E(v)+'</text>';
function wrap(v,n){const out=[];let line='';for(let word of String(v).split(/\s+/)){if(line&&line.length+word.length+1>n){out.push(line);line=''}line+=(line?' ':'')+word;}if(line)out.push(line);return out;}
function card(x,y,w,h,label,value,i,visible){
 let lines=[],sz=24;
 for(;sz>=15;sz--){lines=wrap(value,Math.max(7,Math.floor((w-28)/(sz*.54))));if(lines.length*sz*1.11<=h-44)break;}
 let labelSize=Math.min(22,Math.max(14,(w-28)/(Math.max(1,String(label).length)*.55)));
 const lx=x+14,ly=y+31, first=y+43+sz;
 return rect(x+2,y+4,w,h,'#102333')+rect(x,y,w,h,'#24485b','#79a5b4')+rect(x+4,y+3,w-8,39,'#183647')+text(lx,ly,label,labelSize,'#f9dfa6')+
 '<g data-e5-card="'+i+'" style="opacity:'+(visible?1:0)+'">'+lines.map((l,j)=>text(lx,first+j*sz*1.11,l,sz)).join('')+'</g><g data-e5-mask="'+i+'" style="opacity:'+(visible?0:1)+'">'+text(x+w/2,y+h/2+19,'?',45,'#9ac6cd','middle')+'</g>';
}
function positions(s){let n=s.cards.length;if(n===1)return [[24,26,512,248]];if(n===2)return [[22,17,516,145],[22,176,516,109]];let cols=2,rows=Math.ceil(n/cols),h=(266-12*(rows-1))/rows;return s.cards.map((_,i)=>[22+(i%cols)*266,17+Math.floor(i/cols)*(h+12),248,h]);}
function art(s,open=false){return rect(4,4,552,292,'#142d40','#447683',18)+positions(s).map((p,i)=>card(...p,...s.cards[i],i,open||i<s.given)).join('')}
function set(L,s,open){s.cards.forEach((_,i)=>{let a=L.one('[data-e5-card="'+i+'"]'),b=L.one('[data-e5-mask="'+i+'"]');a.style.opacity=open||i<s.given?'1':'0';b.style.opacity=open||i<s.given?'0':'1'})}
function move(L,s){const frames=[];s.cards.forEach((_,i)=>{if(i<s.given)return;let a=L.one('[data-e5-card="'+i+'"]'),b=L.one('[data-e5-mask="'+i+'"]');frames.push([a,[{opacity:0},{opacity:1}],140,820],[b,[{opacity:1},{opacity:0}],0,450])});return frames}
scene('e5-learning-map',{set:{cards:[['Read','A reusable learning card']],given:0},things:[],draw:(L,s)=>L.full(art(s)),states:{closed:(L,s)=>set(L,s,false),open:(L,s)=>set(L,s,true)},moves:{reveal:{from:'closed',to:'open',ms:850,play:move}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true">'+art(s,true)+'</svg>'});
})();
