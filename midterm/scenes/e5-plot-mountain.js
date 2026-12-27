// Reusable plot/timeline visualization: five positions, labels and content supplied by the lesson.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(x,y,t,s=21,c='#eaf8f3')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+s+'" font-family="system-ui,sans-serif" font-weight="700" fill="'+c+'">'+E(t)+'</text>';
const R=(x,y,w,h,c,rx=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'" stroke="#779ba6"/>';
const wrap=(t,n)=>{let a=[],l='';for(let w of String(t).split(/\s+/)){if(l&&l.length+w.length+1>n){a.push(l);l=''}l+=(l?' ':'')+w}if(l)a.push(l);return a};
const coords=s=>s.stages.map((_,i)=>[72+(i/Math.max(1,s.stages.length-1))*416, s.look==='mountain'? 192-Math.sin(Math.PI*i/Math.max(1,s.stages.length-1))*116:135]);
function art(s,open=false){const p=coords(s),n=p.length;let a=R(7,7,546,286,'#173446',14)+'<path d="M'+p.map(z=>z.join(' ')).join('L')+'" stroke="#8ed5bc" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
 p.forEach(([x,y],i)=>{let [label,value]=s.stages[i],aSize=Math.min(17,Math.max(13,94/Math.max(1,label.length*.55)));a+='<circle cx="'+x+'" cy="'+y+'" r="22" fill="#2f6d72" stroke="#c6efe2" stroke-width="2"/>'+T(x,y+6,i+1,21)+T(x,y-30,label,aSize,'#ffde96')}); 
 let j=Math.max(0,Math.min(n-1,s.focus)),[x,y]=p[j],v=s.stages[j][1];a+='<g data-e5-plot="result" style="opacity:'+(open?1:0)+'"><circle cx="'+x+'" cy="'+y+'" r="30" fill="none" stroke="#ffe19b" stroke-width="4"/>'+R(26,222,508,57,'#244c5c')+wrap(v,45).slice(0,2).map((z,i)=>T(280,245+i*23,z,20)).join('')+'</g>';return a}
function state(L,o){L.one('[data-e5-plot="result"]').style.opacity=o?'1':'0'}
scene('e5-plot-mountain',{set:{stages:[['Start','Begin'],['Middle','Change'],['End','Finish']],focus:0,look:'mountain'},things:[],draw:(L,s)=>L.full(art(s)),states:{ready:L=>state(L,false),shown:L=>state(L,true)},moves:{focus:{from:'ready',to:'shown',ms:900,play:L=>[[L.one('[data-e5-plot="result"]'),[{opacity:0},{opacity:1}],0,900]]}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true">'+art(s,true)+'</svg>'});
})();
