;(()=>{

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const rect=(x,y,w,h,fill,rx=7,stroke="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" '+(stroke?'stroke="'+stroke+'" stroke-width="2"':'')+'/>';
const line=(x,y,x2,y2,c="#759ea8",w=2,d="")=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+' fill="none"/>';
const text=(x,y,s,size=19,c="#eff7f2",align="middle")=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+align+'" font-family="system-ui,sans-serif" font-size="'+size+'" font-weight="650">'+esc(s)+'</text>';
const dot=(x,y,r=6,fill="#ffd271",stroke="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+(stroke?'stroke="'+stroke+'" stroke-width="3"':'')+'/>';
const median=a=>a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2;
const num=v=>Number(String(v).replace("−","-"));
const nfmt=n=>Math.round(n*100)/100;
function dataArt(s,open=true,choice=null){
let a=s.values||[],kind=s.kind||0,mode=s.mode||"dots",reveal=!open,sel=choice==null?null:String(choice);
let out=rect(10,10,540,280,"#0d263b",19,"#50809a")+rect(18,18,524,44,"#143b52",12);
let title={eq:"Balance workshop",ineq:"Number line",rule:"Airlift terminal",grid:"Flight grid",bars:"Stadium records",dots:"Dot plot",hist:"Histogram intervals",box:"Data bench",mean:"Sharing station",spread:"Stadium observations"}[mode]||"Maths";
out+=text(280,46,title,22,"#e8f7f4");
const marker=(x,y,t,c="#ffd271")=>rect(x-23,y-19,46,36,"#223d4a",6,c)+text(x,y+6,t,16,c);
const base=(lo,hi,y=222)=>{let z=x=>53+(x-lo)/(hi-lo||1)*454;out+=line(49,y,513,y,"#afc6cd",3);let inc=Math.max(1,Math.ceil((hi-lo)/10));for(let n=lo;n<=hi;n+=inc)out+=line(z(n),y-6,z(n),y+6)+text(z(n),y+27,n,14);return z};
const card=(x,y,w,h,v,c="#22546b")=>rect(x,y,w,h,c,7,"#7ca1a9")+text(x+w/2,y+h/2+7,v,19);
if(mode==="eq"){
let [m,b,c]=a.map(Number);m=m||1;b=b||0;c=c||0;let v=(c-b)/m,chosen=sel===null?v:num(sel),lhs=m*chosen+b,tilt=reveal?(lhs===c?0:lhs<c?-12:12):0;
out+=text(280,88,m+" × □"+(b?" + "+b:"")+" = "+c,24);
out+='<g transform="rotate('+tilt+' 280 170)">'+line(84,170,476,170,"#efcf93",8)+line(112,170,112,195)+line(448,170,448,195)+rect(38,193,148,12,"#61808a")+rect(374,193,148,12,"#61808a");
for(let i=0;i<m;i++)out+=card(47+i*42,148,39,42,reveal?chosen:"?", "#28758b");
if(b)out+=card(134,108,49,32,b,"#815f3c");
out+=card(400,145,95,46,c,"#815f3c")+'</g>';
out+='<path d="M280 174L242 243H318Z" fill="#355b69"/>'+text(280,267,reveal?m+" × "+chosen+(b?" + "+b:"")+" = "+lhs+"   "+(lhs===c?"=":"≠")+"   "+c:"Make both sides equal",18);
}
else if(mode==="ineq"){
let [v,sign,domain]=a;v=Number(v);let lo=Math.min(-6,v-5),hi=Math.max(12,v+5),z=base(lo,hi,198),x=z(v);out+=text(280,89,domain==="N"?"Natural numbers (including 0)":domain==="Z"?"Integers":"Rational numbers",20);
if(reveal){let inc=sign.includes("=")||sign==="≤"||sign==="≥",left=sign[0]==="<"||sign==="≤";if(domain==="Q"){out+=line(x,198,left?50:514,198,"#64ddbd",8);out+=dot(x,198,8,inc?"#64ddbd":"#0d263b","#64ddbd")}else{for(let k=lo;k<=hi;k++)if((domain!=="N"||k>=0)&&(left?(inc?k<=v:k<v):(inc?k>=v:k>v)))out+=dot(z(k),198,6,"#64ddbd");out+=dot(x,198,8,inc?"#64ddbd":"#0d263b","#64ddbd")}out+=text(280,138,"x "+sign+" "+v,25,"#64ddbd")}else out+=text(280,138,"Choose the correct rule or value",20);
if(reveal&&sel!==null&&Number.isFinite(num(sel)))out+=dot(z(num(sel)),174,7,"#ffc273");
}
else if(mode==="rule"){
let [m,b,x]=a.map(Number);let y=m*x+b;
out+=rect(33,111,130,94,"#214e65",13)+rect(217,111,126,94,"#1f5362",13)+rect(398,111,130,94,"#214e65",13);
out+=text(98,136,"INPUT",16)+text(280,136,"RULE",16)+text(463,136,"OUTPUT",16);
out+=text(98,179,open&&(s.variant==="inverse"||s.variant==="input-role")?"?":x,29,"#ffd271")+text(280,162,open&&kind===1?"?":"× "+m,22)+text(280,190,open&&kind===1?"":"+"+b,19)+text(463,180,reveal?y:"?",29,"#64ddbd");
out+=line(165,162,214,162,"#ffd271",3)+line(344,162,394,162,"#ffd271",3)+text(280,241,reveal?(m+" × "+x+" + "+b+" = "+y):"Input → rule → output",20);
if(reveal){out+=text(280,269,sel===null?"":("Your choice: "+sel),15,"#b5d5df")}
}
else if(mode==="grid"){
let [x,y]=a.map(Number),gx=n=>94+n*47,gy=n=>239-n*20;for(let i=0;i<=8;i++){out+=line(gx(0),gy(i),gx(8),gy(i),"#24465b",1)+line(gx(i),gy(0),gx(i),gy(8),"#24465b",1)+text(gx(i),257,i,12)+text(80,gy(i)+4,i,12)};
out+=line(gx(0),gy(0),gx(8)+15,gy(0),"#b5d3dc",3)+line(gx(0),gy(0),gx(0),gy(8)-10,"#b5d3dc",3)+text(494,257,"x",16)+text(73,73,"y",16);
if(reveal){out+=line(gx(0),gy(0),gx(x),gy(0),"#ffd271",4)+line(gx(x),gy(0),gx(x),gy(y),"#ffd271",4)+dot(gx(x),gy(y),10,"#64ddbd")+text(gx(x)+12,gy(y)-12,"("+x+", "+y+")",16,"#64ddbd","start");let p=sel?.match(/\((-?\d+),\s*(-?\d+)\)/);if(p&&+p[1]!==x||p&&+p[2]!==y)out+=dot(gx(+p[1]),gy(+p[2]),7,"#ffc273")}
}
else if(mode==="bars"||mode==="hist"){let hi=Math.max(...a,1),w=mode==="hist"?119:84;out+=line(81,239,484,239,"#c0d2d6",2);for(let i=0;i<=hi;i+=Math.max(1,Math.ceil(hi/5)))out+=text(67,239-i/hi*142+4,i,12);
a.forEach((v,i)=>{let x=101+i*(mode==="hist"?119:130),y=239-v/hi*142;out+=rect(x,y,w,239-y,i===1?"#36aa9c":"#3a82a5",mode==="hist"?0:6)+text(x+w/2,259,mode==="hist"?i*10+"–<"+(i+1)*10:["A","B","C"][i],14);if(reveal)out+=text(x+w/2,y-8,v,17,"#ffd271")});
if(reveal)out+=text(280,83,"Total: "+a.reduce((p,v)=>p+v,0),18,"#64ddbd");
}
else if(mode==="mean"&&s.variant==="total-count"){out+=card(135,104,290,55,"Total: "+a[0]);out+=text(280,187,a[1]+" equal trays",19);if(reveal)out+=text(280,237,"Each = "+a[0]+" ÷ "+a[1]+" = "+nfmt(a[0]/a[1]),24,"#64ddbd")}
else{
let vals=a.map(Number),sorted=[...vals].sort((x,y)=>x-y),lo=Math.min(0,...vals),hi=Math.max(5,...vals),z=base(lo,hi,226),freq={};for(let n of vals){freq[n]=(freq[n]||0)+1;out+=dot(z(n),211-(freq[n]-1)*15,6,"#83cbd7")}
if(reveal){let med=median(sorted),mean=vals.reduce((p,v)=>p+v,0)/vals.length;let counts=Object.entries(freq).sort((a,b)=>b[1]-a[1]);let mcnt=counts[0]?.[1],modes=counts.filter(p=>p[1]===mcnt).map(p=>p[0]);
if(mode==="box"){let q=sorted.length===5&&kind===1?sorted[1]:median(sorted.slice(0,Math.floor(sorted.length/2))),q3=sorted.length===5&&kind===1?sorted[3]:median(sorted.slice(Math.ceil(sorted.length/2)));
out+=line(z(sorted[0]),120,z(sorted.at(-1)),120,"#9fd3cc",3)+rect(z(q),99,z(q3)-z(q),42,"#265c67",3,"#64ddbd")+line(z(med),99,z(med),141,"#ffd271",4)+line(z(sorted[0]),107,z(sorted[0]),133)+line(z(sorted.at(-1)),107,z(sorted.at(-1)),133)+text(280,81,"Min "+sorted[0]+" · Q1 "+q+" · Median "+med+" · Q3 "+q3+" · Max "+sorted.at(-1),16);}
else if(mode==="mean"){out+=line(z(mean),125,z(mean),225,"#ffd271",3,"4 4")+text(280,91,"Total "+vals.reduce((p,v)=>p+v,0)+" ÷ "+vals.length+" = "+nfmt(mean),21,"#64ddbd");out+='<path d="M'+z(mean)+' 130l-14 22h28Z" fill="#ffd271"/>'}
else if(mode==="spread"){out+=line(z(sorted[0]),114,z(sorted.at(-1)),114,"#ffd271",3)+text(280,91,"Range "+(hi-sorted[0])+" · Median "+med+" · Mean "+nfmt(mean),18,"#64ddbd")+text(280,144,"Mode: "+(mcnt>1?modes.join(", "):"none"),17)}
else out+=text(280,92,vals.length+" observations",21,"#64ddbd")
}else if(mode!=="dots")out+=text(280,91,vals.join(" · "),Math.min(24,450/(vals.join(" · ").length*.55)),"#ffd271");
}
return out;
}

const D={mode:"grid",values:[2,4,4,6],kind:0,label:"",variant:""};scene('grade6-coordinate-grid',{set:D,things:[],draw:(L,s)=>L.full('<g data-stage="math">'+dataArt(s,true)+'</g>'),states:{neutral:(L,s)=>{L.one('[data-stage="math"]').innerHTML=dataArt(s,true)},shown:(L,s)=>{L.one('[data-stage="math"]').innerHTML=dataArt(s,false)}},moves:{show:{from:'neutral',to:'shown',ms:700,play:(L,s)=>{const g=L.one('[data-stage="math"]');g.innerHTML=dataArt(s,false);return [[g,[{opacity:.35},{opacity:1}],0,700]]}}},cover:s=>'<svg viewBox="0 0 560 300">'+dataArt(s,true)+'</svg>'});})();
