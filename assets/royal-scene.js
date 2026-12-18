// Home-only scene. All models and light maps are built locally. See royal-licenses.txt.
import * as T from './royal-vendor.js'
const { R } = T
const tau = 2 * Math.PI
let initialized

function painted(size, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.scale(size,size)
  draw(ctx)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}

// A high dynamic range studio with a cool skylight and warm strip lights.
function sky() {
  // Encode radiance as normalized bytes so filtering works without OES_texture_float_linear.
  const pixels = new Uint8ClampedArray(512*256*4)
  for (let y=0; y<256; y++) for (let x=0; x<512; x++) {
    const u=x/512, v=y/256, i=(y*512+x)*4
    const ramp=t=>Math.max(0, Math.min(1,t))
    const strip=(p,a,b,r)=>ramp((p-a)/r+.5)*ramp((b-p)/r+.5)
    const light=(a,b)=> strip(u,a,b,.023)*strip(v,.28,.84,.114)
    let warm = (light(.10,.16)+light(.59,.606)+light(.81,.84))*5.3+.008
    let cool = (light(.37,.45)+light(.90,.92)+light(.69,.714))*6.3+.031
    cool+=3*(ramp((v-.81)/.18)+strip(v,.68,.71,.04))
    warm+=1.4*(ramp((.18-v)/.1)+strip(v,.48,.489,.015))
    pixels.set([warm+cool*.52,warm*.56+cool*.78,warm*.24+cool,10].map(v=>v*25.5),i)
  }
  const map=new T.DataTexture(new Uint8Array(pixels.buffer),512,256,T.RGBAFormat)
  map.mapping=T.EquirectangularReflectionMapping
  map.needsUpdate=true
  return map
}

function build(scene,world,small) {
  scene.environment=sky()
  scene.environmentIntensity=10
  const metal=(color,roughness=.21,metalness=.94,map=null)=>
    new T.MeshStandardMaterial({color,roughness,metalness,map})
  const gold=metal(0xffac27,.17), silver=metal(0xadc6ee,.16), onyx=metal(0x18263d,.27,.68)
  const shine=new T.MeshBasicMaterial({color:0xffe6a3})
  const halo=painted(128,c=>{
    const g=c.createRadialGradient(.5,.5,0,.5,.5,.5)
    for (const [t,color] of [[0,'#fff'],[.07,'#ffecbe'],[.26,'#ff8b2870'],[1,'#ff610000']]) g.addColorStop(t,color)
    c.fillStyle=g; c.fillRect(0,0,1,1)
  })
  const glow=new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false})
  function flare(parent,x,y,z,size) {
    const sprite=new T.Sprite(glow)
    sprite.position.set(x,y,z); sprite.scale.setScalar(size); parent.add(sprite)
  }
  function mesh(parent,g,m,x=0,y=0,z=0) {
    const obj=new T.Mesh(g,m)
    obj.position.set(x,y,z); parent.add(obj)
    return obj
  }
  function lathe(parent,m,profile,n=small?36:64) {
    return mesh(parent,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n),m)
  }
  function ring(parent,m,y,r,width=.014) {
    const obj=mesh(parent,new T.TorusGeometry(r,width,6,96),m,0,y)
    obj.rotation.x=Math.PI/2
    return obj
  }
  const sphere=new T.SphereGeometry(1,small?20:32,18)
  function ball(parent,m,r,y,x=0,z=0) {
    const b=mesh(parent,sphere,m,x,y,z)
    b.scale.setScalar(r)
    return b
  }
  const board=new T.Group()
  scene.add(board)
  const checks=painted(1024,c=>{
    for (let i=0;i<8;i++) for(let j=0;j<8;j++){
      c.fillStyle=(i+j)%2?'#d3bdab':'#061022'
      c.fillRect(i/8,j/8,.125,.125)
      c.strokeStyle='#e7b467'; c.lineWidth=.0008
      c.strokeRect(i/8,j/8,.125,.125)
    }
    // Deterministic mineral grain and veins in the polished tile surface.
    const texture=c.getImageData(0,0,1024,1024)
    let seed=5
    for(let i=0;i<texture.data.length;i+=4){
      seed=Math.imul(seed,1664525)+1013904223|0
      const x=(i/4)%1024, y=i>>12
      const w=y+.65*x+12*Math.sin(.036*x+.019*y)+4*Math.cos(.09*y)+Math.sin(.28*x)
      const tone=11*seed/2147483648+6*Math.cos(.08*w)+19*Math.pow(Math.sin(.036*w),32)
      for(let j=0;j<3;j++) texture.data[i+j]+=tone
    }
    c.putImageData(texture,0,0)
    const sheen=c.createLinearGradient(0,.15,1,.33)
    for (const [t,color] of [[0,'#1c3559aa'],[.18,'#8dc1ff68'],[.27,'#09162e88'],[.52,'#ffc57277'],[.68,'#09162e55'],[.85,'#b3d2ff88'],[1,'#12254388']]) {
      sheen.addColorStop(t,color)
    }
    c.fillStyle=sheen; c.fillRect(0,0,1,1)
  })
  checks.anisotropy=4
  mesh(board,new T.CircleGeometry(4,96),metal(0xffffff,.18,.53,checks)).rotation.x=-Math.PI/2
  lathe(board,onyx,[[0,-.42],[3.82,-.42],[4,-.31],[4,0],[3.89,.008]],96)
  lathe(board,onyx,[[0,-2.04],[.45,-1.69],[2.25,-1.17],[3.52,-.72],[3.86,-.38]],16)
  lathe(board,gold,[[0,-2.5],[.45,-1.68],[.31,-1.67]],16)
  ring(board,gold,-.03,4,.042); ring(board,gold,0,3.8,.02)
  ring(board,gold,-.34,3.982,.045); ring(board,shine,-.32,3.99)
  ring(board,gold,-.75,3.48,.038); ring(board,gold,-1.14,2.25,.027)
  for(let i=0;i<16;i++){
    const a=tau*i/16
    flare(board,4*Math.cos(a),-.32,4*Math.sin(a), i%2 ? .74 : .38)
  }
  flare(board,0,-2.48,0,1.42)
  const crest=painted(256,c=>{
    c.beginPath(); c.moveTo(.5,.04); c.lineTo(.94,.21); c.quadraticCurveTo(.92,.8,.5,.97)
    c.quadraticCurveTo(.08,.8,.06,.21); c.closePath()
    c.fillStyle='#061027';c.fill()
    c.lineWidth=.04;c.strokeStyle='#ffbe54';c.stroke()
    c.fillStyle='#ffce61'; c.textAlign='center'; c.font='bold 108px serif'
    c.scale(1/256,1/256); c.fillText('K',128,180)
    c.beginPath(); c.moveTo(98,86); c.lineTo(91,52); c.lineTo(115,72); c.lineTo(128,43)
    c.lineTo(141,72); c.lineTo(165,52); c.lineTo(158,86); c.fill()
  })
  mesh(board,new T.PlaneGeometry(.94,.94),new T.MeshBasicMaterial({map:crest,alphaTest:.5}),0,-.28,4.05)
  const base=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  world.createCollider(R.ColliderDesc.cylinder(.21,4).setTranslation(0,-.21,0).setFriction(.87),base)
  world.createCollider(R.ColliderDesc.cone(.78,3.7).setTranslation(0,-1.2,0)
    .setRotation({x:1,y:0,z:0,w:0}),base)

  function crown(group,y,r,m) {
    lathe(group,m,[[r*.64,y],[r*.86,y+r*.25],[r,y+r*.8],[r*.72,y+r*.65],[0,y+r*.5]])
    for (let i=0;i<8;i++){
      const a=tau*i/8
      const jewel=mesh(group,new T.CylinderGeometry(.02,r*.23,r*.68,6),m,r*Math.sin(a),y+r*.83,r*Math.cos(a))
      jewel.rotation.set(.45,a,0,'YXZ')
      ball(group,m,r*.135,y+r*1.16,r*1.14*Math.sin(a),r*1.14*Math.cos(a))
    }
    ring(group,m,y,r*.75,.027)
  }

  // Round the reflected highlights on the broad faces of chased metal details.
  function relief(geometry,x,y,width,height) {
    const {position,normal}=geometry.attributes
    for (let i=0;i<normal.count;i++) {
      const z=normal.getZ(i)
      if(Math.abs(z)<.99) continue
      const u=(position.getX(i)-x)/width, v=(position.getY(i)-y)/height
      const length=Math.hypot(u,v,z)
      normal.setXYZ(i,u/length,v/length,z/length)
    }
    return geometry
  }
  function knight(group,m) {
    const head=new T.Shape()
    head.moveTo(-.32,.56)
    head.bezierCurveTo(-.56,1.18,-.34,1.94,.04,1.87)
    head.lineTo(.16,2.08);head.lineTo(.21,1.81);head.lineTo(.39,1.64)
    head.lineTo(.68,1.35);head.lineTo(.61,1.18);head.lineTo(.46,1.2)
    head.quadraticCurveTo(.27,1.34,.08,1.34)
    head.quadraticCurveTo(-.05,1.15,.36,.56)
    head.closePath()
    mesh(group,relief(new T.ExtrudeGeometry(head,{depth:.23,bevelSegments:5,bevelSize:.073,bevelThickness:.112}),0,1.31,.72,1.7),m,0,0,-.115)
    for(let i=0;i<8;i++){
      const a=i*.19
      const tuft=ball(group,m,.116,1.86-i*.135,-.06-.42*Math.sin(a+.23))
      tuft.scale.set(.184,.07,.155); tuft.rotation.z=.45+i*.08
    }
    for (const sign of [-1,1]) {
      ball(group,onyx,.04,1.65,.23,.228*sign)
      ball(group,onyx,.028,1.34,.576,.216*sign)
    }
    group.rotation.y=-.15
  }
  const shadowMat=new T.MeshBasicMaterial({map:painted(128,c=>{
    const g=c.createRadialGradient(.5,.5,0,.5,.5,.5)
    g.addColorStop(.4,'#000a'); g.addColorStop(1,'#0000')
    c.fillStyle=g; c.fillRect(0,0,1,1)
  }),transparent:true,depthWrite:false})
  const pieces=[]
  function piece(type,x,z,scale) {
    const obj=new T.Group(), group=new T.Group()
    scene.add(obj); obj.add(group)
    group.scale.setScalar(scale)
    const m=type==='king'?gold:silver
    lathe(group,m,[[0,0],[.55,0],[.56,.09],[.54,.13],[.48,.16],[.48,.23],[.46,.28],
      [.39,.3],[.37,.35],[.4,.4],[.4,.43],[.34,.49],[.325,.53],[0,.54]])
    ring(group,gold,.115,.54,.026); ring(group,gold,.365,.391,.023)
    if(type==='knight') knight(group,m)
    else {
      const h={king:1.55,queen:1.41,rook:1.18,bishop:1.32,pawn:1.04}[type]
      lathe(group,m,[[.4,.4],[.36,.51],[.27,.64],[.205,h*.77],[.188,h-.15],[.21,h-.09],
        [.33,h-.062],[.33,h],[.24,h+.028],[.24,h+.09],[0,h+.1]])
      ring(group,gold,h+.05,.255,.033)
      if(type==='pawn') ball(group,m,.338,h+.4)
      if(type==='bishop'){
        lathe(group,m,[[0,h],[.27,h+.14],[.35,h+.26],[.36,h+.38],[.29,h+.51],[.1,h+.76],[0,h+.84]])
        ball(group,gold,.087,h+.84)
      }
      if(type==='queen') crown(group,h+.1,.398,m)
      if(type==='rook') {
        lathe(group,m,[[.22,h],[.415,h+.1],[.415,h+.34],[.32,h+.34],[.31,h+.25],[0,h+.24]])
        const battlement=new T.Shape()
        battlement.absarc(0,0,.4,0,.44,false)
        battlement.absarc(0,0,.315,.44,0,true)
        battlement.closePath()
        const block=new T.ExtrudeGeometry(battlement,{depth:.167,bevelThickness:.012,bevelSize:.012,bevelSegments:2})
        for(let i=0;i<8;i++) mesh(group,block,m,0,h+.34).rotation.set(-Math.PI/2,tau*i/8,0,'YXZ')
      }
      if(type==='king'){
        lathe(group,m,[[.2,h],[.24,h+.17],[.394,h+.47],[.39,h+.53],[.2,h+.61],[0,h+.61]])
        ring(group,gold,h+.55,.35,.024)
        ball(group,m,.095,h+.68)
        const cross=new T.Shape()
        cross.moveTo(-.073,0)
        for(const [a,b] of [[-.042,.165],[-.212,.117],[-.212,.32],[-.042,.265],[-.093,.466],
          [.093,.466],[.042,.265],[.212,.32],[.212,.117],[.042,.165],[.073,0]]) cross.lineTo(a,b)
        cross.closePath()
        mesh(group,relief(new T.ExtrudeGeometry(cross,{depth:.09,bevelThickness:.02,bevelSize:.019,bevelSegments:2}),0,.23,.44,.68),m,0,h+.71,-.045)
      }
    }
    const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,.002,z)
      .setCcdEnabled(true).setAngularDamping(.27).setLinearDamping(.06))
    const height={king:2.73,queen:1.99,rook:1.69,bishop:2.25,pawn:1.78,knight:2.11}[type]
    function collider(r,y,half,density) {
      world.createCollider(R.ColliderDesc.cylinder(half*scale,r*scale).setTranslation(0,y*scale,0)
        .setDensity(density).setFriction(.79).setRestitution(.18),body)
    }
    collider(.535,.15,.15,4); collider(.255,height/2,(height-.6)/2,1); collider(.343,height-.18,.18,1)
    const shadow=mesh(board,new T.PlaneGeometry(1.75*scale,1.75*scale),shadowMat)
    shadow.rotation.x=-Math.PI/2
    pieces.push({body,obj,shadow})
  }
  piece('pawn',-3.32,.55,.592)
  piece('knight',-2.24,1.23,.87)
  piece('queen',-1.19,-.72,1.08)
  piece('king',0,1.42,1.048)
  piece('bishop',1.22,-.65,.89)
  piece('rook',2.24,1.25,.95)
  piece('pawn',3.32,.55,.592)

  const orbit=new T.Group()
  orbit.position.set(0,2.55,-4.32); orbit.rotation.z=.145
  scene.add(orbit)
  ring(orbit,gold,0,3.01,.026)
  ring(orbit,shine,.019,3.015,.009)
  flare(orbit,3,0,0,1.6); flare(orbit,-2.96,0,0,.85)
  const diadem=new T.Group()
  orbit.add(diadem); diadem.rotation.z=-.145
  crown(diadem,.45,.415,gold); flare(diadem,0,.74,.23,1.73)
  const key=new T.DirectionalLight(0xffdfb1,2.7)
  key.position.set(4,7,3)
  const rim=new T.DirectionalLight(0x7ab5ff,3.4)
  rim.position.set(-5,3,-4)
  const fire=new T.PointLight(0xffa531,14,7)
  fire.position.set(.2,2,-1.58)
  scene.add(key,rim,fire)
  return {board,base,pieces,fire}
}

export async function mount(container) {
  const canvas=document.createElement('canvas')
  const small=navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4 || innerWidth<640
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!gl) throw Error('WebGL2 unavailable')
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(26,1,.1,65)
  const events=new AbortController()
  const listen=(target,name,handler)=>target.addEventListener(name,handler,{signal:events.signal})
  let frame=0,world,resize,visibility
  function dispose() {
    if(events.signal.aborted) return
    events.abort()
    cancelAnimationFrame(frame)
    resize?.disconnect(); visibility?.disconnect()
    world?.free()
    const resources=new Set([scene.environment])
    scene.traverse(obj=>{
      if(obj.isMesh) resources.add(obj.geometry)
      if(obj.material){ resources.add(obj.material); resources.add(obj.material.map) }
    })
    for(const resource of resources) resource?.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }
  try {
    await (initialized??=R.init())
    world=new R.World({x:0,y:-9.81,z:0})
    const dt=1/120
    world.timestep=dt
    const {board,base,pieces,fire}=build(scene,world,small)
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    renderer.toneMapping=T.ACESFilmicToneMapping
    renderer.toneMappingExposure=.69
    canvas.style.cssText='display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:-4px'
    canvas.tabIndex=0
    canvas.setAttribute('role','group')
    canvas.setAttribute('aria-label',container.closest('[lang]')?.lang==='en'?'Rotate chessboard by dragging or using arrow keys':'چرخاندن صفحهٔ شطرنج با کشیدن یا کلیدهای جهت‌نما')
    let quality=small?1.35:1.75, sensitivity=.01, inView=true
    let previous=0,remainder=0,slow=0,dirty=true,elapsed=0
    let pointer=null,x,y,lastMove=0,release=-Infinity,vx=0,vy=0,dx=0,dy=0
    const increment=new T.Quaternion(), inverse=new T.Quaternion(), angles=new T.Euler(0,0,0,'YXZ')
    function schedule(){
      dirty=true
      if(!frame && inView && !document.hidden && !events.signal.aborted) frame=requestAnimationFrame(draw)
    }
    let halfHeight=3.44
    function fit(){
      const w=container.clientWidth,h=container.clientHeight
      if(!w||!h) return
      sensitivity=Math.PI/(Math.min(w,h)*.6)
      renderer.setPixelRatio(Math.min(quality,devicePixelRatio,Math.sqrt(1500000/(w*h))))
      renderer.setSize(w,h,false)
      camera.aspect=w/h
      halfHeight=Math.max(3.44,4.35/camera.aspect)
      camera.position.set(0,4.15,16)
      camera.lookAt(0,.63,0)

      schedule()
    }
    function draw(now){
      frame=0
      if(!inView || document.hidden) {previous=0;return}
      const ms=previous?now-previous:16
      if(!dirty && ms<(pointer===null && small ? 31 : 15)){
        frame=requestAnimationFrame(draw);return
      }
      if(ms>50 && ++slow>12 && quality>.86) {
        quality=Math.max(.85,quality*.75)
        slow=0; fit()
      }
      previous=now
      dirty=false
      remainder+=Math.min(.1,ms/1000)
      let steps=Math.floor(remainder/dt)
      remainder-=steps*dt
      const idle=pointer===null && now-release>3400
      while(steps>0) {
        const pitch=Math.max(-.08,Math.min(.08,dy/steps))
        const yaw=Math.max(-.08,Math.min(.08,dx/steps))
        dy-=pitch;dx-=yaw;steps--
        const coast=pointer===null && !motion.matches
        const auto=idle && !motion.matches ? .049 : 0
        increment.setFromEuler(angles.set(pitch+(coast?vy*dt:0),yaw+(coast?vx*dt:0)+auto*dt,0))
        if(coast){ vx*=Math.exp(-dt*3.4);vy*=Math.exp(-dt*3.4) }
        board.quaternion.premultiply(increment).normalize()
        base.setNextKinematicRotation(board.quaternion)
        world.step()
        elapsed+=dt
      }
      // Preserve the full circular silhouette as it turns towards the lens.
      const q=board.quaternion
      const tilt=Math.abs(2*(q.y*q.z+q.w*q.x))
      const half=Math.max(halfHeight,3.44+1.47*tilt*tilt)
      camera.fov=Math.atan(half/Math.hypot(16,3.52))*360/Math.PI
      camera.updateProjectionMatrix()
      inverse.copy(board.quaternion).invert()
      for(const {body,obj,shadow} of pieces){
        if(!obj.visible) continue
        obj.position.copy(body.translation())
        obj.quaternion.copy(body.rotation())
        shadow.position.copy(obj.position).applyQuaternion(inverse)
        shadow.visible=Math.abs(shadow.position.y)<.22 && shadow.position.lengthSq()<14.2
        shadow.position.y=.012
        if(obj.position.y < -10) {
          obj.visible=shadow.visible=false
          body.setEnabled(false)
        }
      }
      if(!motion.matches) fire.position.x=Math.sin(elapsed*.65)*2.1
      renderer.render(scene,camera)
      if(!motion.matches || pointer!==null || !idle || Math.abs(dx)+Math.abs(dy)>.001) {
        if(!frame) frame=requestAnimationFrame(draw)
      } else previous=0
    }
    listen(canvas,'pointerdown',e=>{
      if(pointer!==null || e.button!==0) return
      pointer=e.pointerId
      canvas.setPointerCapture(pointer)
      x=e.clientX;y=e.clientY;lastMove=e.timeStamp
      vx=vy=dx=dy=0
      canvas.style.cursor='grabbing'
      schedule()
    })
    listen(canvas,'pointermove',e=>{
      if(e.pointerId!==pointer) return
      const dtMs=Math.max(8,e.timeStamp-lastMove)
      const horizontal=(e.clientX-x)*sensitivity,vertical=(e.clientY-y)*sensitivity
      dx+=horizontal;dy+=vertical
      const speed=a=>Math.min(4,Math.max(-4,a*1000/dtMs))
      vx=.45*vx+.55*speed(horizontal)
      vy=.45*vy+.55*speed(vertical)
      x=e.clientX;y=e.clientY;lastMove=e.timeStamp
      schedule()
    })
    function end(e){
      if(pointer===null || e.pointerId!==undefined && pointer!==e.pointerId) return
      if(e.type!=='pointerup' || e.timeStamp-lastMove>85) vx=vy=0
      pointer=null;release=performance.now()
      canvas.style.cursor='grab'
      schedule()
    }
    for(const event of ['pointerup','pointercancel','lostpointercapture']) listen(canvas,event,end)
    listen(window,'blur',end)
    listen(canvas,'keydown',e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return
      e.preventDefault()
      dx+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0
      dy+=e.key==='ArrowDown'?.2:e.key==='ArrowUp'?-.2:0
      vx=vy=0; release=performance.now()
      schedule()
    })
    listen(motion,'change',()=>{vx=vy=0;schedule()})
    listen(document,'visibilitychange',()=>{previous=0;schedule()})
    listen(canvas,'webglcontextlost',dispose)
    resize=new ResizeObserver(fit)
    resize.observe(container)
    visibility=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;previous=0;schedule()})
    visibility.observe(container)
    fit()
    container.append(canvas)
    return dispose
  } catch(error) {
    dispose()
    throw error
  }
}
