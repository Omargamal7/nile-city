// Reusable plot/timeline visualization: five positions, labels and content supplied by the lesson.
;(()=>{
const E=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(x,y,t,s=21,c='#eaf8f3')=>'<text stroke="none" x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+s+'" font-family="system-ui,sans-serif" font-weight="700" fill="'+c+'">'+E(t)+'</text>';
const R=(x,y,w,h,c,rx=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'" stroke="#779ba6"/>';
const measure=document.createElement('canvas').getContext('2d');const wrap=(t,w,sz)=>{measure.font='700 '+sz+'px system-ui,sans-serif';let a=[],l='';for(let v of String(t).split(/\s+/)){if(l&&measure.measureText(l+' '+v).width>w){a.push(l);l=''}l+=(l?' ':'')+v}if(l)a.push(l);return a};
const coords=s=>s.stages.map((_,i)=>[72+(i/Math.max(1,s.stages.length-1))*416, s.look==='mountain'? 190-Math.sin(Math.PI*i/Math.max(1,s.stages.length-1))*92:135]);
function art(s,open=false){const p=coords(s),n=p.length;let a=R(7,7,546,286,'#173446',14)+'<path d="M'+p.map(z=>z.join(' ')).join('L')+'" stroke="#8ed5bc" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
 p.forEach(([x,y],i)=>{let [label,value]=s.stages[i],aSize=22,limit=i===0||i===n-1?120:108,ls=wrap(label,limit,aSize);while(aSize>20&&ls.some(l=>measure.measureText(l).width>limit)){aSize--;ls=wrap(label,limit,aSize)}a+='<circle cx="'+x+'" cy="'+y+'" r="22" fill="#2f6d72" stroke="#c6efe2" stroke-width="2"/>'+T(x,y+7,i+1,22)+ls.map((l,j)=>T(x,y-30-(ls.length-1-j)*aSize*1.28,l,aSize,'#ffde96')).join('')});
 let j=Math.max(0,Math.min(n-1,s.focus)),[x,y]=p[j],v=s.stages[j][1];a+='<g data-e5-plot="result" style="opacity:'+(open?1:0)+'"><circle cx="'+x+'" cy="'+y+'" r="30" fill="none" stroke="#ffe19b" stroke-width="4"/>'+R(26,222,508,57,'#244c5c')+wrap(v,480,24).map((z,i,a)=>T(280,253+(i-(a.length-1)/2)*25,z,24)).join('')+'</g>';return a}
function state(L,o){L.one('[data-e5-plot="result"]').style.opacity=o?'1':'0'}
scene('e5-plot-mountain',{set:{stages:[['Start','Begin'],['Middle','Change'],['End','Finish']],focus:0,look:'mountain'},things:[],draw:(L,s)=>L.full('<g stroke="none">'+art(s)+'</g>'),states:{ready:L=>state(L,false),shown:L=>state(L,true)},moves:{focus:{from:'ready',to:'shown',ms:900,play:L=>[[L.one('[data-e5-plot="result"]'),[{opacity:0},{opacity:1}],0,900]]}},cover:s=>'<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">'+art(s,true)+'</g></svg>'});
})();
