// Original equine sculpture. Each section describes an ellipse swept through
// the body: center XYZ, profile radius XY, and lateral radius Z.
export function knight(group,m,{T,mesh,ball,onyx,gold}) {
  function loft(rows, sides=18, subdivisions=3, material=m) {
    const count=(rows.length-1)*subdivisions
    const geometry=new T.CylinderGeometry(1,1,1,sides,count,true)
    const {position,normal}=geometry.attributes
    for(let i=0;i<=count;i++) {
      const index=Math.min(rows.length-2,Math.floor(i/subdivisions))
      const t=i/subdivisions-index
      const [x,y,z,a,b,c]=rows[index].map((p,k)=>{
        const q=rows[index+1][k]
        const d=(q-rows[Math.max(index-1,0)][k])*.5
        const e=(rows[Math.min(index+2,rows.length-1)][k]-p)*.5
        return p+(q-p)*t*t*(3-2*t)+t*(1-t)*(d*(1-t)-e*t)
      })
      for(let j=0;j<=sides;j++) {
        const angle=j*2*Math.PI/sides
        const r=Math.cos(angle)
        position.setXYZ(i*(sides+1)+j,x+a*r,y+b*r,z+c*Math.sin(angle))
      }
    }
    geometry.computeVertexNormals()
    // Average the duplicated vertices across each circular texture seam.
    const n=new T.Vector3(), other=new T.Vector3()
    for(let i=0;i<=count;i++){
      const first=i*(sides+1), last=first+sides
      n.fromBufferAttribute(normal,first).add(other.fromBufferAttribute(normal,last)).normalize()
      normal.setXYZ(first,n.x,n.y,n.z)
      normal.setXYZ(last,n.x,n.y,n.z)
    }
    mesh(group,geometry,material)
  }

  // Broad shoulders taper into a recurved neck.
  loft([
    [0,.475,0,.334,0,.333],
    [-.026,.565,0,.347,0,.312],
    [-.1,.78,0,.313,0,.244],
    [-.171,1.04,0,.245,0,.191],
    [-.151,1.285,0,.247,-.033,.191],
    [-.076,1.505,0,.241,-.056,.217],
    [.012,1.656,0,.191,-.089,.181],
    [.069,1.726,0,0,0,0]
  ],28,4)
  // Poll, jaw, nasal bridge and rounded muzzle.
  loft([
    [-.19,1.622,0,0,0,0],
    [-.122,1.62,0,0,-.17,.145],
    [.006,1.602,0,0,-.249,.217],
    [.135,1.586,0,-.024,-.253,.221],
    [.255,1.558,0,-.058,-.194,.19],
    [.399,1.466,0,-.079,-.121,.139],
    [.534,1.391,0,-.074,-.105,.13],
    [.643,1.328,0,-.071,-.116,.143],
    [.715,1.282,0,-.045,-.081,.109],
    [.746,1.26,0,0,0,0]
  ],28,4)

  // Each lock follows the curvature of the crest, with a swept pointed end.
  for(let i=0;i<9;i++){
    const t=i/8
    const x=-.416+.46*Math.pow(1-t,2.4)
    const y=1.804-.886*t
    const spread=.31-.168*t
    loft([
      [x+.088,y-.09,0,0,0,0],
      [x,y-.036,0,-.039,.078,.164],
      [x-.114,y-.043-.094*t,0,-.048,.078,.149],
      [x-spread*.79,y-.089-.157*t,0,-.025,.044,.086],
      [x-spread,y-.192-.13*t,0,0,0,0]
    ],12,3)
  }
  function detail(material,x,y,z,w,h,d,angle) {
    const shape=ball(group,material,1,y,x,z)
    shape.scale.set(w,h,d)
    shape.rotation.z=angle
  }
  for(const sign of [-1,1]){
    loft([
      [.064,1.754,.103*sign,.093,0,.074],
      [.065,1.865,.136*sign,.091,0,.058],
      [.078,1.99,.155*sign,.053,0,.035],
      [.11,2.098,.177*sign,0,0,0]
    ],14,4)
    detail(onyx,.112,1.933,.165*sign,.024,.094,.019,-.14)
    // The brow and cheek sit on the curvature of the skull.
    detail(m,.082,1.507,.168*sign,.157,.155,.066,-.26)
    detail(m,.246,1.679,.156*sign,.115,.043,.043,-.35)
    detail(gold,.268,1.623,.177*sign,.054,.039,.022,-.23)
    detail(onyx,.277,1.622,.19*sign,.034,.027,.014,-.23)
    detail(onyx,.657,1.339,.13*sign,.041,.023,.013,.59)
    detail(onyx,.654,1.276,.116*sign,.073,.009,.012,-.36)
  }
  group.rotation.y=-.28
}
