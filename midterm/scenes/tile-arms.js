;(()=>{
const K=mathsKit,P='arms-',r=(x,y,w,h,f,o='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+o+'/>',g=(id,b,o=0)=>K.group(id,b,'style="opacity:'+o+';transform-origin:0 0"'),lab=(x,y,t,z=24,c='#e8f8ef')=>K.type(x,y,String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'),z,c),int=(n,d=0,max=100)=>Math.min(max,Math.max(0,Number.isFinite(Number(n))?Math.floor(Number(n)):d));
// Engine uses a global cubic-bezier; pre-map multi-keyframe offsets so picture cues
// align with real elapsed milestones, rather than showing labels ahead of tiles.
const clockFrac=x=>{if(x<=0||x>=1)return Math.min(1,Math.max(0,x));let l=0,h=1;for(let i=0;i<24;i++){let t=(l+h)/2,v=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(v<x)l=t;else h=t}let t=(l+h)/2;return 3*(1-t)*t*t+t*t*t};
const timed=frames=>frames.map(f=>({...f,offset:clockFrac(f.offset),easing:'linear'}));

function info(s){let A=int(s.arms,4,8),M=int(s.middle,1,49),N=Math.max(1,int(s.stage,4,1000000)),cw=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,M)))),ch=Math.max(1,Math.ceil(M/cw)),u=Math.min(15,111/(cw+8),118/(ch+8));let core=Array.from({length:M},(_,i)=>[(i%cw)-(cw-1)/2,Math.floor(i/cw)-(ch-1)/2]);let compass=[[1,0],[0,-1],[-1,0],[0,1],[1,-1],[-1,-1],[-1,1],[1,1]],dirs=compass.slice(0,A);return {A,M,N,cw,ch,u,core,dirs,rule:A+' × n + '+M,result:A*N+M}}
function armPos(d,k,j){let [dx,dy]=d.dirs[k],hx=(d.cw-1)/2,hy=(d.ch-1)/2;return [dx?(dx*(hx+j)):0,dy?(dy*(hy+j)):0]}
function tile(p,d,x,y,c,bright=false){let u=d.u;return K.tile(p,x-u/2+.7,y-u/2+.7,u-1.4,c)+(bright?r(x-u/2+.6,y-u/2+.6,u-1.2,u-1.2,'none','rx="2" stroke="#fff4a6" stroke-width="1.9"'):'')}
function art(p,s){let d=info(s),a=K.board(p);
 for(let n=1;n<=4;n++){let x=18+(n-1)*132,cx=x+65,cy=105;
 let frame=r(x,14,128,190,'#203d4b','rx="11" stroke="#87b7b8"')+r(x+7,21,114,28,'#112e3f','rx="7"')+lab(cx,42,n,23);
 let base='';for(let [xx,yy] of d.core)base+=tile(p,d,cx+xx*d.u,cy+yy*d.u,'gold');
 for(let k=0;k<d.A;k++)for(let j=1;j<=Math.min(n,3);j++){let [xx,yy]=armPos(d,k,j);base+=tile(p,d,cx+xx*d.u,cy+yy*d.u,'blue')}
 let count=r(x+19,164,90,32,'#d5f2e1','rx="7"')+lab(cx,188,d.A*n+d.M,26,'#19483c');
 a+=g('stage'+n,frame+base,n<4?1:0)+g('number'+n,count,n<4?1:0);
 if(n===4){for(let k=0;k<d.A;k++){let [xx,yy]=armPos(d,k,4);a+=g('new'+k,tile(p,d,cx+xx*d.u,cy+yy*d.u,'blue',true))}
 let arms='',mid='';for(let k=0;k<d.A;k++)for(let j=1;j<=4;j++){let [xx,yy]=armPos(d,k,j);arms+=r(cx+xx*d.u-d.u/2,cy+yy*d.u-d.u/2,d.u,d.u,'none','rx="2" stroke="#aef5fc" stroke-width="2"')}
 for(let [xx,yy] of d.core)mid+=r(cx+xx*d.u-d.u/2,cy+yy*d.u-d.u/2,d.u,d.u,'none','rx="2" stroke="#ffebae" stroke-width="2"');
 a+=g('armsLit',arms)+g('middleLit',mid);
 }
 }
 a+=g('spareTray',r(214,218,132,49,'#112b3c','rx="9" stroke="#91b5b1" stroke-dasharray="3 3"'));
 a+=g('ruleBack',r(114,218,332,59,'#132f3f','rx="11" stroke="#769b9c"'));
 a+=g('armRule',r(133,228,161,38,'#b9e7ef','rx="7"')+lab(213,255,d.A+' × n',28,'#1c5468'))+g('middleRule',r(302,228,125,38,'#ffe1a4','rx="7"')+lab(364,255,'+ '+d.M,28,'#77531d'));
 a+=g('aheadBack',r(72,218,416,65,'#163543','rx="11" stroke="#9cc4b5"'));
 a+=g('placeholderArm',r(87,230,170,41,'#b9e7ef','rx="7"')+lab(159,259,d.A+' ×',27,'#1c5468')+r(197,234,50,33,'#e9fafc','rx="5" stroke="#6eadcc"')+lab(222,257,'n',24,'#1c5468'));
 a+=g('stageToken',r(13,231,64,40,'#f1f9ee','rx="8" stroke="#7fb9b6"')+lab(45,259,d.N,Math.max(20,Math.min(26,56/(String(d.N).length*.65))),'#174c55'));
 a+=g('subArm',r(87,230,170,41,'#b9e7ef','rx="7"')+lab(172,259,d.A+' × '+d.N,Math.max(20,Math.min(27,155/(String(d.A+' × '+d.N).length*.64))),'#1c5468'));
 a+=g('subPlus',r(265,230,76,41,'#ffe1a4','rx="7"')+lab(303,259,'+ '+d.M,27,'#77531d'));
 a+=g('answer',r(349,230,124,41,'#b4efd2','rx="7"')+lab(411,259,'= '+d.result,Math.max(20,Math.min(27,115/(String('= '+d.result).length*.64))),'#1a6746'));
 return a}
const show=(L,id,on)=>{let e=K.find(L,id);if(e){e.style.transform='none';e.style.opacity=on?1:0}};
function state(L,s,k){let d=info(s),four=k!=='three',rule=k==='ruled',ahead=k==='ahead';show(L,'spareTray',false);show(L,'stage4',four);show(L,'number4',four);for(let j=0;j<d.A;j++)show(L,'new'+j,four);for(let id of ['armsLit','middleLit','ruleBack','armRule','middleRule'])show(L,id,rule);for(let id of ['aheadBack','subArm','subPlus','answer'])show(L,id,ahead);show(L,'placeholderArm',false);show(L,'stageToken',false)}
function plan(L,s,k){let d=info(s),moves=[],cues=[],set=(t,id,on=true)=>cues.push([t,()=>show(L,id,on)]);if(k==='grow'){set(250,'stage4');if(d.A)set(450,'spareTray');for(let j=0;j<d.A;j++){let t=850+j*(1700/Math.max(1,d.A)),[dx,dy]=armPos(d,j,4),x0=280+(j-(d.A-1)/2)*Math.min(15,105/Math.max(1,d.A)),y0=242,x1=479+dx*d.u,y1=105+dy*d.u,tx=x0-x1,ty=y0-y1,from='translate('+tx+'px,'+ty+'px)';moves.push([K.find(L,'new'+j),timed([{offset:0,opacity:0,transform:from},{offset:450/3800,opacity:0,transform:from},{offset:580/3800,opacity:1,transform:from},{offset:t/3800,opacity:1,transform:from},{offset:(t+650)/3800,opacity:1,transform:'translate(0px,0px)'},{offset:1,opacity:1,transform:'translate(0px,0px)'}]),0,3800]);}set(3180,'spareTray',false);set(3200,'number4')}
 if(k==='rule'){set(300,'armsLit');set(700,'ruleBack');set(1050,'armRule');moves.push([K.find(L,'armRule'),[{transform:'translateY(-18px)',opacity:0},{transform:'translateY(0px)',opacity:1}],1050,1550]);set(1820,'middleLit');set(2200,'middleRule');moves.push([K.find(L,'middleRule'),[{transform:'translateY(-18px)',opacity:0},{transform:'translateY(0px)',opacity:1}],2200,2700]);}
 if(k==='ahead'){for(let id of ['armsLit','middleLit','ruleBack','armRule','middleRule'])set(400,id,false);set(400,'aheadBack');set(400,'placeholderArm');set(400,'subPlus');moves.push([K.find(L,'stageToken'),timed([{offset:0,opacity:0,transform:'translateX(0px)'},{offset:600/3400,opacity:0,transform:'translateX(0px)'},{offset:780/3400,opacity:1,transform:'translateX(0px)'},{offset:1300/3400,opacity:1,transform:'translateX(177px)'},{offset:1450/3400,opacity:0,transform:'translateX(177px)'},{offset:1,opacity:0,transform:'translateX(177px)'}]),0,3400]);set(1450,'placeholderArm',false);set(1450,'subArm');set(2500,'answer');moves.push([K.find(L,'answer'),[{transform:'translateX(-18px)',opacity:0},{transform:'translateX(0px)',opacity:1}],2500,3000])}
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])}}
let ix=0;scene('tile-arms',{set:{arms:4,middle:1,rule:'',stage:4,result:''},things:['tiles'],draw:(L,s)=>L.full(art(P,s))+L.piece('tiles','',[217,21,392,192],{tap:'The tiles',also:'disabled'}),states:Object.fromEntries(['three','four','ruled','ahead'].map(k=>[k,(L,s)=>state(L,s,k)])),moves:Object.fromEntries(Object.entries({grow:['three','four',3800],rule:['four','ruled',3600],ahead:['ruled','ahead',3400]}).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>plan(L,s,k).moves,cues:(L,s)=>plan(L,s,k).cues}])),cover:s=>K.svg(art(P+'c'+(++ix),s))})
})();
