/* Test-only THREE surface. It deliberately does not implement WebGL; harness rendering is a 2D diagnostic view. */
;(() => {
  'use strict';
  class Vector2 { constructor(x=0,y=0){this.x=x;this.y=y;} set(x,y){this.x=x;this.y=y;return this;} }
  class Vector3 { constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;} set(x,y,z){this.x=x;this.y=y;this.z=z;return this;} }
  class Object3D {
    constructor(){this.position=new Vector3();this.rotation={x:0,y:0,z:0};this.userData={};this.children=[];this.parent=null;this.visible=true;}
    add(child){if(!child)return; if(child.parent)child.parent.remove(child);child.parent=this;this.children.push(child);}
    remove(child){const i=this.children.indexOf(child);if(i>=0){this.children.splice(i,1);child.parent=null;}}
    traverse(fn){fn(this);for(const child of this.children)child.traverse?child.traverse(fn):fn(child);}
  }
  class Group extends Object3D {}
  class Scene extends Group {}
  class OrthographicCamera extends Object3D {
    constructor(left,right,top,bottom,near,far){super();this.left=left;this.right=right;this.top=top;this.bottom=bottom;this.near=near;this.far=far;}
    lookAt(x,y,z){this.target={x,y,z};}
    updateProjectionMatrix(){}
    updateMatrixWorld(){}
  }
  class Light extends Object3D { constructor(color,intensity){super();this.color=color;this.intensity=intensity;} }
  class Color { constructor(value){this.value=value;} }
  class Plane { constructor(normal,constant){this.normal=normal;this.constant=constant;} }
  class Raycaster {
    constructor(){this.ray={intersectPlane:()=>null};}
    setFromCamera(){}
    intersectObjects(){return [];}
  }
  class WebGLRenderer {
    constructor({canvas}){this.domElement=canvas;this.canvas=canvas;this.pixelRatio=1;this.info={render:{calls:0,triangles:0}};this.disposed=false;this.context=canvas&&canvas.getContext?canvas.getContext('2d'):null;WebGLRenderer.lastRenderer=this;}
    setPixelRatio(value){this.pixelRatio=value;}
    setSize(width,height){if(this.canvas){this.canvas.width=Math.round(width*this.pixelRatio);this.canvas.height=Math.round(height*this.pixelRatio);}}
    render(scene,camera){this.info.render.calls++;this.lastScene=scene;if(this.context)this.drawDiagnostic(scene,camera);}
    drawDiagnostic(scene,camera){
      const c=this.context,w=this.canvas.width,h=this.canvas.height;
      c.clearRect(0,0,w,h);c.fillStyle='#d9c8aa';c.fillRect(0,0,w,h);
      const roots=[];scene.traverse(o=>{if(o!==scene&&o.visible&&o.userData)roots.push(o);});
      const world=roots.find(o=>o.userData.homeKind==='world');
      const view=world&&world.userData.view||{angle:Math.PI/4,target:{x:0,z:0},quadrant:0};
      const angle=Number(view.angle)||0,target=view.target||{x:0,z:0};
      const cA=Math.cos(angle),sA=Math.sin(angle);
      const visibleWidth=Math.max(1,camera.right-camera.left),visibleHeight=Math.max(1,camera.top-camera.bottom);
      const scale=Math.min(w/visibleWidth,h/visibleHeight)*.66,cx=w*.5,cy=h*.47;
      const project=(x,z,y=0)=>{const dx=x-target.x,dz=z-target.z;const sx=cA*dx-sA*dz,sy=sA*dx+cA*dz;return{x:cx+sx*scale,y:cy+sy*scale*.34-y*scale};};
      if(world){
        for(const zone of world.userData.layout.zones){
          const pts=[[zone.xMin,zone.zMin],[zone.xMax,zone.zMin],[zone.xMax,zone.zMax],[zone.xMin,zone.zMax]].map(p=>project(p[0],p[1]));
          c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.closePath();
          c.fillStyle=zone.id==='veranda'?'#b9a27c':zone.id==='bedroom'?'#c7ad8a':'#d5bd98';c.fill();c.strokeStyle='#8d765b';c.lineWidth=2;c.stroke();
        }
        for(const o of world.userData.layout.obstacles){const p=project(o.x,o.z);c.fillStyle='#826b57';c.fillRect(p.x-o.w*scale*.5,p.y-o.d*scale*.17,o.w*scale,o.d*scale*.34);}
        c.fillStyle='#5b4939';c.font='bold 12px sans-serif';c.textAlign='right';c.fillText('CAMERA '+((view.quadrant||0)+1)+'/4',w-18,22);
      }
      const drawables=roots.filter(o=>o.userData.homeType||o.userData.homeAvatar).sort((a,b)=>a.position.x+a.position.z-(b.position.x+b.position.z));
      for(const o of drawables){
        const p=project(o.position.x,o.position.z,o.position.y||0);
        if(o.userData.homeAvatar){
          c.fillStyle='#2c5f6b';c.beginPath();c.ellipse(p.x,p.y,scale*.19,scale*.28,0,0,Math.PI*2);c.fill();
          c.fillStyle='#c78e66';c.beginPath();c.arc(p.x,p.y-scale*.35,scale*.13,0,Math.PI*2);c.fill();
          c.strokeStyle='#243c42';c.lineWidth=2;c.stroke();
        } else {
          const spec=o.userData.homeSpec||{footprint:{w:.8,d:.8}};let fw=spec.footprint.w,fd=spec.footprint.d;if((Math.round(o.rotation.y/(Math.PI/2))&1)===1){const t=fw;fw=fd;fd=t;}
          const pts=[[-fw/2,-fd/2],[fw/2,-fd/2],[fw/2,fd/2],[-fw/2,fd/2]].map(q=>project(o.position.x+q[0],o.position.z+q[1]));
          c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.closePath();
          const palette={'home-sofa':'#397d78','home-bed':'#d8b27e','home-table':'#a66c43','home-chair':'#b75f50','home-bench':'#8b6544','home-plant':'#59865b','home-lamp':'#d6b15d','home-shelf':'#956644','home-rug':'#b36f58'};
          c.globalAlpha=o.userData.homePreview?0.55:1;c.fillStyle=palette[o.userData.homeType]||'#7b7972';c.fill();c.strokeStyle=o.userData.homePreview?'#2e8b57':'#5a493b';c.lineWidth=2;c.stroke();c.globalAlpha=1;
          if(!o.userData.homePreview){c.fillStyle='#292722';c.font='11px sans-serif';c.textAlign='center';c.fillText(o.userData.homeType.replace('home-',''),p.x,p.y+4);}
        }
      }
    }
    dispose(){this.disposed=true;}
    forceContextLoss(){this.context=null;}
  }
  const FakeThree={Vector2,Vector3,Object3D,Group,Scene,OrthographicCamera,HemisphereLight:Light,DirectionalLight:Light,Color,Plane,Raycaster,WebGLRenderer,SRGBColorSpace:'srgb',ACESFilmicToneMapping:1};
  if(typeof window!=='undefined')window.FakeThree=FakeThree;
  else if(typeof module!=='undefined')module.exports=FakeThree;
})();