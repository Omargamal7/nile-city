// A reusable nonfiction argument/paragraph organizer. All roles and words supplied by lesson data.
;(()=>{
 const E=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 const T=(x,y,t,n=22,c='#e8f5f4')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${n}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`;
 const P=(d,c,z='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${z}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const C=(x,y,r,c,z='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}"/>`;
 const B='#99dcec',A='#f6d784',M='#9de6c1',F='#f6b9b4',ink='#233d42',cream='#f4e9d4',shades=['#f3d17f','#acdbe6','#a5e1b6','#e6b8a4','#c9b9e8'];
 const short=(t,w)=>Math.min(29,(w-8)/Math.max(1,String(t).length*.54));
 function board(s){return '<defs><linearGradient id="ees-desk" x2="0" y2="1"><stop stop-color="#426d70"/><stop offset="1" stop-color="#224b54"/></linearGradient><linearGradient id="ees-paper" x2="0" y2="1"><stop stop-color="#fff4dd"/><stop offset="1" stop-color="#e4d2ae"/></linearGradient></defs>'+R(3,3,554,294,'#0c2732',18,'#548591',2)+R(12,11,536,278,'url(#ees-desk)',14)+P('M28 59H532M28 276H532','none','#74928e',1)+R(20,18,520,33,'#214a59',9)+T(280,43,s.title,29)}
 function paper(x,y,w,h,role,lines=[],color=B,hot=false){let o=R(x+3,y+5,w,h,'#152f3b',6)+R(x,y,w,h,'url(#ees-paper)',6,hot?A:'#e9d2a1',hot?3:1.2)+R(x,y,w,35,color,6)+T(x+w/2,y+26,role,short(role,w),ink);
  let max=Math.min(h<125?2:3,lines.length);for(let i=0;i<max;i++){let yy=y+61+i*29;o+=T(x+w/2,yy,lines[i],short(lines[i],w),ink)}return o}
 function note(x,y,w,text,c=A){let words=String(text).split(' '),lines=[''];for(let q of words){let i=lines.length-1;if((lines[i]+' '+q).trim().length>8&&lines[i])lines.push(q);else lines[i]=(lines[i]+' '+q).trim()}let h=lines.length>1?63:41;return R(x+2,y+4,w,h,'#142e34',5)+R(x,y,w,h,c,5,'#edf2d8',1)+lines.slice(0,2).map((t,i)=>T(x+w/2,y+(lines.length>1?25+i*28:29),t,Math.max(25,Math.min(29,short(t,w))),ink)).join('')}
 function arrow(x,y,X,Y,c=A){return P(`M${x} ${y}L${X} ${Y}`,'none',c,3)+P(`M${X} ${Y}l-11-6v12z`,c)}
 function art(s,k){
  let out=board(s),slots=s.slots||[],strips=s.strips||[],kind=s.kind,show=k>0,practice=s.variant==='practice',n=slots.length;
  if(practice&&!show)return out+paper(140,68,280,175,'?',[],B);
  if(kind==='balance'){
   const rows=slots.slice(0,2),w=220;rows.forEach((q,i)=>{let x=40+i*260;out+=paper(x,66,w,116,practice&&!show?'?':q.role,practice&&!show?[]:show?q.lines:[],i?F:M,show&&s.focus===i);});
   out+=P('M84 201H476','none','#f1d895',6)+P('M280 201l-21 45h42z','#dbbf80')+P('M120 201v27M440 201v27','none','#f1d895',3)+P('M76 228h88m232 0h88','none','#c2d3c4',5);
   if(show&&strips[0])out+=T(280,270,strips[0],29,A);return out
  }
  if(kind==='outline'){
   const w=240,h=96;slots.slice(0,4).forEach((q,i)=>{let x=31+(i%2)*258,y=66+Math.floor(i/2)*108;out+=paper(x,y,w,h,practice&&!show?'?':q.role,show?q.lines:[],shades[i],show&&s.focus===i);});
   if(show&&strips[0])out+=T(280,287,strips[0],29,A);return out
  }
  if(kind==='review'){
   let x=29,y=62;out+=paper(x,y,241,186,practice&&!show?'?':slots[0]?.role||'',show?slots[0]?.lines||[]:[],B,show);
   out+=paper(290,y,241,186,practice&&!show?'?':slots[1]?.role||'',show?slots[1]?.lines||[]:[],M,show);
   if(show&&strips[0])out+=T(280,275,strips[0],29,A);return out
  }
  // Five paragraph parts are laid out as readable rows on an actual paper organizer;
  // the right edge is a detachable evidence strip that slides into the selected row.
  const rowH=n>4?41:Math.min(58,218/Math.max(1,n)),y0=62,w=350;
  out+=R(36,58,w+7,222,'#b8a482',5,'#ead8ae')+R(43,55,w,222,'#fff1d6',6,'#d5be93')+P('M63 57V276','none','#c99f89',1.2);
  slots.slice(0,5).forEach((q,i)=>{let y=y0+i*rowH,c=shades[i],active=s.focus===i;
   out+=R(63,y,139,rowH-5,c,4)+T(132.5,y+(rowH-5)/2+9,practice&&!show?'?':q.role,short(q.role,139),ink)+R(207,y,182,rowH-5,show&&active?'#d8ecd4':'#ebdcbf',4,show&&active?'#297c69':'#c9b998',show&&active?2:1);
   if(show&&(q.lines||[]).length){let t=q.lines[0];out+=T(298,y+(rowH-5)/2+9,t,short(t,182),ink);}
   else if(!practice)out+=P(`M214 ${y+(rowH-5)/2}h143`,'none','#b9a788',1.4,'3 4');
  });
  if(strips.length){const i=Math.max(0,Math.min(strips.length-1,s.targetSlot<0?0:s.targetSlot)),t=strips[i];
   if(!show&&!practice)out+='<g data-essay-strip="">'+note(396,96,132,t,A)+'</g>';
   if(show&&s.targetSlot>=0){let y=y0+Math.min(n-1,s.targetSlot)*rowH+(rowH-5)/2;out+=C(410,y,12,M)+P(`M404 ${y}l4 4 8-9`,'none',ink,2.6);}
   if(practice&&!show)out+=note(396,96,132,'?',A);
  }
  return out
 }
 function target(L,s){let i=Math.max(0,s.focus),coords=s.kind==='balance'?[150+Math.min(i,1)*260,126,180,100]:s.kind==='outline'?[151+(i%2)*258,113+Math.floor(i/2)*108,195,84]:s.kind==='review'?[156+Math.min(i,1)*250,155,190,110]:[450,117,145,90];return L.piece('target','<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="transparent"/></svg>',coords,{tap:'Explore the organizer',also:'disabled'})}
 function render(L,s,k){L.one('[data-english-essay]').innerHTML=art(s,k)}
 function play(L,s){let e=L.one('[data-essay-strip]'),n=s.slots.length;if(!e||s.targetSlot<0||!n)return [];let rowH=n>4?41:Math.min(58,218/n),toY=62+Math.min(n-1,s.targetSlot)*rowH+(rowH-5)/2,box=e.getBBox(),dx=298-(box.x+box.width/2),dy=toY-(box.y+box.height/2);return [[e,[{transform:'translate(0px,0px)'},{transform:'translate('+dx*.55+'px,'+(dy*.45-14)+'px)'},{transform:'translate('+dx+'px,'+dy+'px)'}],220,1050]];}
 scene('english-essay',{set:{kind:'outline',slots:[],strips:[],targetSlot:-1,focus:-1,title:'',variant:''},things:['target'],draw:(L,s)=>L.full('<g data-english-essay="">'+art(s,0)+'</g>')+target(L,s),states:{neutral:(L,s)=>render(L,s,0),reveal:(L,s)=>render(L,s,1)},moves:{show:{from:'neutral',to:'reveal',ms:2500,play,cues:(L,s)=>[[1700,()=>render(L,s,1)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
