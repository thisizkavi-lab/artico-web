import * as THREE from 'three';

/** Scene-specific low-top sneakers fitted over the existing rig's baked footwear.
 * Fit against skinned vertices in the actual standing pose, not hard-coded
 * world offsets. The shoes are attached to their respective foot bones.
 */
export function fitSneakers(root: THREE.Group) {
  const wardrobe = root.getObjectByName('Wardrobe') as THREE.SkinnedMesh | undefined;
  if (!wardrobe?.isSkinnedMesh) throw new Error('Sneakers require a skinned wardrobe');
  root.updateMatrixWorld(true);
  wardrobe.skeleton.update();
  const positions = wardrobe.geometry.getAttribute('position');
  const indices = wardrobe.geometry.getAttribute('skinIndex');
  const weights = wardrobe.geometry.getAttribute('skinWeight');
  const up = new THREE.Vector3(0, 1, 0);
  const point = new THREE.Vector3();
  const component = (attr: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, i: number, c: number) =>
    c === 0 ? attr.getX(i) : c === 1 ? attr.getY(i) : c === 2 ? attr.getZ(i) : attr.getW(i);
  const vertexPositions = Array.from({length:positions.count}, (_, i) =>
    wardrobe.getVertexPosition(i, new THREE.Vector3()).applyMatrix4(wardrobe.matrixWorld));
  const floor = vertexPositions.reduce((min,p)=>Math.min(min,p.y),Infinity);
  const footVertices = new Set<number>();
  // The rest of the wardrobe stays untouched. The original sole/upper triangles
  // below the ankle are removed in a private index buffer, never a shared GLB.
  for (const side of ['L', 'R'] as const) {
    const foot = root.getObjectByName('Bip01_' + side + '_Foot') as THREE.Bone | undefined;
    const toe = root.getObjectByName('Bip01_' + side + '_Toe0');
    if (!foot || !toe) throw new Error('Missing foot rig ' + side);
    const forward = toe.getWorldPosition(new THREE.Vector3()).sub(foot.getWorldPosition(new THREE.Vector3()));
    forward.y = 0;
    if (forward.lengthSq() < 1e-6) throw new Error('Invalid foot orientation');
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(up, forward).normalize();
    const bones = new Set<number>();
    wardrobe.skeleton.bones.forEach((bone, i) => {
      if (bone.name.startsWith('Bip01_' + side + '_Foot') || bone.name.startsWith('Bip01_' + side + '_Toe')) bones.add(i);
    });
    const samples: THREE.Vector3[] = [];
    for (let i=0; i<positions.count; i++) {
      let sum=0;
      for(let j=0;j<4;j++) if(bones.has(component(indices,i,j))) sum+=component(weights,i,j);
      if(sum<.35) continue;
      point.copy(vertexPositions[i]);
      if(point.y <= floor + .105) {
        samples.push(point.clone());
        if(point.y < floor + .071) footVertices.add(i);
      }
    }
    if(samples.length < 12) throw new Error('Not enough shoe vertices ' + side);
    const xs=samples.map(p=>p.dot(right)), zs=samples.map(p=>p.dot(forward));
    const x0=Math.min(...xs), x1=Math.max(...xs), z0=Math.min(...zs), z1=Math.max(...zs);
    const width = Math.max(.086, x1-x0+.012), length = Math.max(.19,z1-z0+.018);
    if(width>.17 || length>.36) throw new Error('Unexpected shoe dimensions ' + width + ' / ' + length);
    const shoe = new THREE.Group();
    shoe.name = 'directed-sneaker-' + side;
    shoe.position.copy(right.clone().multiplyScalar((x0+x1)/2).add(forward.clone().multiplyScalar((z0+z1)/2)));
    shoe.position.y = floor + .002;
    shoe.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right.normalize(), up, forward));
    // Rounded, closed loft: rubber sole and distinct stitched upper.
    const stations = [0,.10,.27,.55,.82,.95,1];
    const widths = [.60,.91,.96,1,.95,.75,.42];
    function loft(bottom:number, heights:number[], material:THREE.Material) {
      const verts:number[]=[], faces:number[]=[];
      const segments=16;
      for(let k=0;k<stations.length;k++) {
        const z=(stations[k]-.5)*length;
        for(let s=0;s<segments;s++) {
          const a=2*Math.PI*s/segments;
          const x=Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.58)*width*.5*widths[k];
          const y=bottom+(heights[k]-bottom)*Math.pow((Math.sin(a)+1)/2,.72);
          verts.push(x,y,z);
        }
      }
      for(let k=0;k<stations.length-1;k++) for(let s=0;s<segments;s++) {
        const a=k*segments+s,b=k*segments+(s+1)%segments,c=b+segments,d=a+segments;
        faces.push(a,b,c,a,c,d);
      }
      for(let s=1;s<segments-1;s++) {faces.push(0,s+1,s);const b=(stations.length-1)*segments;faces.push(b,b+s,b+s+1);}
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(faces);g.computeVertexNormals();
      const mesh=new THREE.Mesh(g,material);mesh.castShadow=true;mesh.receiveShadow=true;shoe.add(mesh);return mesh;
    }
    const cream=new THREE.MeshStandardMaterial({color:'#f3ede2',roughness:.84,side:THREE.DoubleSide});
    const upper=new THREE.MeshStandardMaterial({color:'#344d4c',roughness:.91,side:THREE.DoubleSide});
    const toeMat=new THREE.MeshStandardMaterial({color:'#a8c1b8',roughness:.88,side:THREE.DoubleSide});
    loft(0,[.025,.025,.026,.026,.025,.023,.020],cream);
    loft(.021,[.069,.095,.109,.088,.061,.049,.041],upper);
    // Light toe overlay and four crossed cotton laces, visible from the two-shot.
    const toeCap=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),toeMat);
    toeCap.scale.set(width*.41,.026,length*.17);
    toeCap.position.set(0,.040,length*.32);
    shoe.add(toeCap);
    for(let i=0;i<4;i++) {
      const z=length*(-.12+i*.092), y=.107-i*.008;
      const curve=new THREE.LineCurve3(new THREE.Vector3(-width*.29,y-.004,z),new THREE.Vector3(width*.29,y-.004,z+.014));
      const lace=new THREE.Mesh(new THREE.TubeGeometry(curve,1,.0032,5,false),cream);
      shoe.add(lace);
    }
    // Foot attaches preserving the measured world pose, then follows its bone.
    foot.attach(shoe);
  }
  const old=wardrobe.geometry;
  const index=old.getIndex();
  const out:number[]=[];
  const count=index?.count ?? positions.count;
  for(let i=0;i<count;i+=3) {
    const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,c=index?index.getX(i+2):i+2;
    if(footVertices.has(a)&&footVertices.has(b)&&footVertices.has(c))continue;
    out.push(a,b,c);
  }
  const geometry=old.clone();
  geometry.userData={...geometry.userData,isPooled:false};
  geometry.clearGroups();
  geometry.setIndex(out);
  wardrobe.geometry=geometry;
}
