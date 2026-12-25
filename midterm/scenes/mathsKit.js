const mathsKit=(function mathsKitFactory(){
 const {svg,full,r,e,p,g,seq,grad,defs,el,sty,show,a}=scienceKit;
 const ink='#e7f7ff';
 const bg=()=>defs(grad('mathBg',['#142c42','#0e1c2c'])+grad('board',['#37556a','#20394f','#182d40'])+grad('tileBlue',['#b0f3ef','#49bfc4','#238b9d'])+grad('tileGold',['#fff0b8','#f5bd63','#c68530'])+grad('tileWhite',['#f7fbff','#c3d6e3','#8198aa'])+grad('well',['#132638','#294357']))+r(0,0,560,300,'url(#mathBg)')+r(13,13,534,274,'#071722',18)+r(18,9,524,272,'url(#board)',16)+p('M31 18H529','none','#658197',1.5)+seq(4,i=>e(i%2?529:31,i>1?267:23,3,3,'#728a98'));
 const txt=(x,y,t,size=26,fill=ink,weight=700)=>`<text x="${x}" y="${y}" fill="${fill}" stroke="none" text-anchor="middle" font-size="${size}" font-family="system-ui,sans-serif" font-weight="${weight}">${t}</text>`;
 const tile=(x,y,w,h,t,color='Blue')=>r(x-w/2,y+3,w,h,'#102b3c',Math.min(7,w/5))+r(x-w/2,y,w,h,`url(#tile${color})`,Math.min(7,w/5))+p(`M${x-w/2+4} ${y+3}H${x+w/2-4}`,'none','#fff',.9)+txt(x,y+h*.71,t,Math.min(31,h*.69,w*.75),'#102c40',800);
 const input=s=>{const m=/^(\d+)(?:\.(\d{0,3}))?$/.exec(String(s));return m?{whole:m[1],frac:m[2]||''}:{whole:'0',frac:''}};
 const data=s=>{const A=input(s.a),B=input(s.b),frac=Math.max(A.frac.length,B.frac.length),whole=Math.max(A.whole.length,B.whole.length),n=whole+frac+1;
 const chars=q=>(' '+q.whole.padStart(whole,' ')+q.frac.padEnd(frac,' ')).split('');
 const x=chars(A),y=chars(B),out=Array(n).fill(' '),carries=Array(n).fill(0),totals=Array(n).fill(0);let carry=0;
 for(let i=n-1;i>=0;i--){const t=Number(x[i]||0)+Number(y[i]||0)+carry;totals[i]=t;out[i]=String(t%10);carry=Math.floor(t/10);if(i)carries[i-1]=carry}
 let i=0;while(i<whole&&out[i]==='0')out[i++]=' ';
 return {A,B,frac,whole,n,x,y,out,carries,totals};
 };
 return {svg,full,r,e,p,g,seq,grad,defs,el,sty,show,a,bg,txt,tile,data};
})();
