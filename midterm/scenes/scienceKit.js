// Shared low-cost SVG materials and movement primitives. No runtime timers.
const scienceKit=(()=>{
 const svg=(body,view='0 0 560 300')=>pairKit.box(view,'<g stroke="none">'+body+'</g>','aria-hidden="true"');
 const grad=(id,stops,extra='')=>'<linearGradient id="'+id+'" '+extra+'>'+stops.map(([p,c,o])=>'<stop offset="'+p+'%" stop-color="'+c+'" stop-opacity="'+(o??1)+'"/>').join('')+'</linearGradient>';
 const radial=(id,stops,extra='')=>'<radialGradient id="'+id+'" '+extra+'>'+stops.map(([p,c,o])=>'<stop offset="'+p+'%" stop-color="'+c+'" stop-opacity="'+(o??1)+'"/>').join('')+'</radialGradient>';
 const url=id=>'url(#'+id+')';
 const find=(L,n)=>L.one('[data-art="'+n+'"]');
 const group=(name,body,extra='')=>'<g data-art="'+name+'" '+extra+'>'+body+'</g>';
 const opacity=(L,name,value)=>{find(L,name).style.opacity=value};
 const scale=(L,name,value)=>{find(L,name).style.transform=value};
 const key=(L,name,frames,start,end)=>[find(L,name),frames,start,end];
 const frame=(name,frames,start,end)=>[name,frames,start,end];
 const dust=(n,x,y,w,h,color='#d6f6ff')=>Array.from({length:n},(_,i)=>{
  const px=x+(i*37%97)/97*w,py=y+(i*29%89)/89*h;
  return '<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+(1.5+i%3*.65)+'" fill="'+color+'" opacity="'+(.4+(i%4)*.14)+'"/>';
 }).join('');
 const shadow=(x,y,rx,ry,id)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+url(id)+'"/>';
 const light=(p)=>'<defs>'+grad(p+'sky',[[0,'#214b6e'],[60,'#86c9d8'],[100,'#f4ddba']],'x2="0" y2="1"')+grad(p+'floor',[[0,'#bcae96'],[57,'#9a8473'],[100,'#554c4b']],'x2="0" y2="1"')+radial(p+'shadow',[[0,'#081319',.55],[100,'#081319',0]])+'</defs>';
 return {svg,grad,radial,url,find,group,opacity,scale,key,frame,dust,shadow,light};
})();
