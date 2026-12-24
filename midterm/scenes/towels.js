const K=scienceKit,P='tw-';
const shape='M-68 87Q-38 80 0 88T68 87L64 229Q27 242 -1 232T-66 231Z';
function art(p,s,dry=false){
 const defs='<defs>'+K.grad(p+'shade',[[0,'#344c69'],[60,'#729ca9'],[100,'#add2d1']],'x2="0" y2="1"')+K.grad(p+'wet',[[0,'#245b6c'],[25,'#5296a4'],[52,'#1c5d75'],[73,'#498d99'],[100,'#1b445b']])+K.grad(p+'dry',[[0,'#8bd2d4'],[25,'#d7efdf'],[52,'#83c8cd'],[73,'#c0e6dd'],[100,'#7cb5be']])+K.grad(p+'floor',[[0,'#b5b1a3'],[100,'#5e666c']],'x2="0" y2="1"')+'<pattern id="'+p+'weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H5M0 0V5" stroke="#d7f7f3" stroke-opacity=".16" stroke-width=".5"/></pattern>'+K.radial(p+'shadow',[[0,'#0d1a26',.48],[100,'#0d1a26',0]])+'</defs>';
 const terrace=defs+'<rect width="560" height="300" fill="'+K.url(p+'shade')+'"/><path d="M0 0H560V51L0 69Z" fill="#24394f"/><path d="M0 51L560 32V42L0 65Z" fill="#a5aa94" opacity=".48"/><path d="M14 40H29V243H14ZM531 34H547V244H531Z" fill="#53616b"/><path d="M0 235L560 235V300H0Z" fill="'+K.url(p+'floor')+'"/><path d="M0 236H560M0 272H560" stroke="#e7deca" stroke-opacity=".24"/><path d="M0 88Q280 105 560 83" fill="none" stroke="#2d3343" stroke-width="4"/>';
 const towels=[['left',150],['right',410]].map(([k,x])=>{
  const windy=s[k]==='wind',light=dry&&windy;
  const cloth='<path d="'+shape+'" fill="'+K.url(p+'wet')+'" stroke="#173f54" stroke-width="1.2"/>'+K.group(k+'dry','<path d="'+shape+'" fill="'+K.url(p+'dry')+'"/>','style="opacity:'+(light?1:0)+'"')+'<path d="'+shape+'" fill="'+K.url(p+'weave')+'"/><path d="M-66 100Q0 111 66 99M-64 213Q0 225 64 213M-64 219Q0 231 64 219" fill="none" stroke="#d8efdf" stroke-width="3" opacity=".65"/><path d="M-40 96Q-51 163 -37 220M4 99Q16 160 4 225M42 97Q29 160 43 224" fill="none" stroke="#102e44" opacity=".14" stroke-width="7"/><path d="M-60 90V227M59 90V230" stroke="#c8ebde" stroke-dasharray="2 3" stroke-width="1" opacity=".8"/>';
  const wind=windy?K.group(k+'wind','<path d="M-100 59Q-71 48 -42 59T17 59M-92 131Q-61 119 -31 129T34 127M39 186Q70 172 95 179" fill="none" stroke="#dff9ff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>'):'';
  const drops=K.group(k+'drops','<path d="M-36 242q-6 10 0 13q6 -3 0 -13M12 249q-5 8 0 11q5 -3 0 -11M46 239q-4 7 0 9q4 -2 0 -9" fill="#9de1ef" stroke="#e6fffe" stroke-width="1"/><ellipse cx="-6" cy="278" rx="38" ry="6" fill="#3b7185" opacity=".62"/>','style="opacity:'+(light?0:1)+'"');
  return '<g transform="translate('+x+' 0)">'+K.shadow(0,266,83,18,p+'shadow')+K.group(k+'cloth',cloth,'style="transform-box:fill-box;transform-origin:50% 0%"')+wind+drops+'<g fill="#dfb277" stroke="#6e4a37" stroke-width="1"><rect x="-54" y="77" width="10" height="22" rx="3" transform="rotate(-8 -50 90)"/><rect x="44" y="77" width="10" height="22" rx="3" transform="rotate(7 50 90)"/></g></g>';
 }).join('');
 return terrace+towels;
}
const state=(L,s,dry)=>['left','right'].forEach(k=>{
 const yes=dry&&s[k]==='wind';K.opacity(L,k+'dry',yes?1:0);K.opacity(L,k+'drops',yes?0:1);K.scale(L,k+'cloth','rotate(0deg)');
});
scene('towels',{
 set:{left:'wind',right:'still'},things:[],
 draw:(L,s)=>L.full('<g stroke="none">'+art(P,s)+'</g>'),states:{wet:(L,s)=>state(L,s,false),dry:(L,s)=>state(L,s,true)},
 moves:{dry:{from:'wet',to:'dry',ms:5600,play:(L,s)=>['left','right'].filter(k=>s[k]==='wind').flatMap(k=>[
 K.key(L,k+'cloth',[{transform:'rotate(0deg)'},{transform:'rotate(3deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(3deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(0deg)'}],0,5600),
 K.key(L,k+'dry',[{opacity:0},{opacity:.12,offset:.3},{opacity:1}],0,5600),K.key(L,k+'drops',[{opacity:1},{opacity:0}],0,5600),
 K.key(L,k+'wind',[{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-8px)'},{transform:'translateX(0px)'}],0,5600)
 ])}},
 cover:s=>K.svg(art(P+'c',s))
});
