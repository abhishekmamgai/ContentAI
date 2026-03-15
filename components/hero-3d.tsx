'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return
    
    const canvas = canvasRef.current
    const container = containerRef.current
    
    const sz = () => ({ w: container.clientWidth, h: container.clientHeight })
    let { w, h } = sz()
    
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)
    cam.position.set(0, 0, 7)
    
    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.4))
    const dL = new THREE.DirectionalLight(0xE8EDFF, 1.0)
    dL.position.set(5, 8, 5)
    dL.castShadow = true
    scene.add(dL)
    const pL = new THREE.PointLight(0x1A56FF, 3, 12)
    pL.position.set(-3, 3, 4)
    scene.add(pL)
    const pL2 = new THREE.PointLight(0x7C3AFF, 2, 10)
    pL2.position.set(4, -2, 3)
    scene.add(pL2)
    
    // Crystal group
    const group = new THREE.Group()
    scene.add(group)
    
    const crystalDefs = [
      { geo: new THREE.IcosahedronGeometry(1.6, 1), pos: [0, 0, 0] as const, col: 0xC8D8FF, wire: 0x1A56FF, scale: 1 },
      { geo: new THREE.OctahedronGeometry(0.9, 1), pos: [1.6, 0.8, -0.5] as const, col: 0xD8C8FF, wire: 0x7C3AFF, scale: 0.85 },
      { geo: new THREE.TetrahedronGeometry(0.7, 1), pos: [-1.4, 0.7, 0.3] as const, col: 0xC8F0FF, wire: 0x1A9FFF, scale: 0.8 },
      { geo: new THREE.IcosahedronGeometry(0.55, 0), pos: [0.7, -1.5, 0.5] as const, col: 0xE8D4FF, wire: 0x9C3AFF, scale: 0.75 },
      { geo: new THREE.OctahedronGeometry(0.45, 0), pos: [-0.6, -1.2, -0.8] as const, col: 0xD0E8FF, wire: 0x1A56FF, scale: 0.7 },
    ]
    
    interface MeshData {
      mesh: THREE.Mesh
      wMesh: THREE.Mesh
      d: typeof crystalDefs[0]
    }
    
    const meshes: MeshData[] = []
    crystalDefs.forEach(d => {
      const mat = new THREE.MeshPhongMaterial({
        color: d.col,
        transparent: true,
        opacity: 0.55,
        shininess: 120,
        specular: 0xffffff,
        side: THREE.DoubleSide,
      })
      const wMat = new THREE.MeshBasicMaterial({
        color: d.wire,
        wireframe: true,
        transparent: true,
        opacity: 0.22
      })
      const mesh = new THREE.Mesh(d.geo, mat)
      const wMesh = new THREE.Mesh(d.geo.clone(), wMat)
      mesh.position.set(...d.pos)
      wMesh.position.set(...d.pos)
      mesh.scale.setScalar(d.scale)
      wMesh.scale.setScalar(d.scale)
      mesh.castShadow = true
      group.add(mesh)
      group.add(wMesh)
      meshes.push({ mesh, wMesh, d })
    })
    
    // Particles
    const N = 300
    const pPos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const r = 3.5 + Math.random() * 1.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pPos[i * 3 + 2] = r * Math.cos(phi)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = new THREE.PointsMaterial({ color: 0x1A56FF, size: 0.04, transparent: true, opacity: 0.45, sizeAttenuation: true })
    const pts = new THREE.Points(pGeo, pMat)
    scene.add(pts)
    
    // Rings
    const ringGeo = new THREE.TorusGeometry(2.4, 0.008, 8, 80)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x1A56FF, transparent: true, opacity: 0.12 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 2
    scene.add(ring)
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.005, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0x7C3AFF, transparent: true, opacity: 0.08 })
    )
    ring2.rotation.x = 1
    ring2.rotation.z = 0.5
    scene.add(ring2)
    
    // Mouse
    let mx = 0, my = 0
    let tmx = 0, tmy = 0
    const handleMouseMove = (e: MouseEvent) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2
      tmy = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    document.addEventListener('mousemove', handleMouseMove)
    
    const handleResize = () => {
      const s = sz()
      renderer.setSize(s.w, s.h)
      cam.aspect = s.w / s.h
      cam.updateProjectionMatrix()
    }
    window.addEventListener('resize', handleResize)
    
    let t = 0
    let animationId: number
    const loop = () => {
      animationId = requestAnimationFrame(loop)
      t += 0.007
      mx += (tmx - mx) * 0.04
      my += (tmy - my) * 0.04
      
      group.rotation.y = t * 0.18 + mx * 0.35
      group.rotation.x = Math.sin(t * 0.22) * 0.18 + my * 0.2
      
      // Individual crystal breathe
      meshes.forEach((m, i) => {
        const b = Math.sin(t * 0.9 + i * 1.1) * 0.04 + 1
        m.mesh.scale.setScalar(m.d.scale * b)
        m.wMesh.scale.setScalar(m.d.scale * b)
      })
      
      // Light orbit
      pL.position.x = Math.cos(t * 0.7) * 4 + mx * 1.5
      pL.position.y = Math.sin(t * 0.5) * 3 + my * 1.5
      pL2.position.x = Math.cos(t * 0.5 + 2) * 3
      pL2.position.y = Math.sin(t * 0.6 + 1) * 2.5
      
      pts.rotation.y = t * 0.04
      pts.rotation.x = t * 0.02
      
      ring.rotation.z = t * 0.08
      ring2.rotation.y = t * 0.06
      
      renderer.render(scene, cam)
    }
    loop()
    
    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
    }
  }, [])
  
  return (
    <div ref={containerRef} className="relative h-screen flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full opacity-0 animate-fade-in"
        style={{ animationDelay: '0.6s' }}
      />
    </div>
  )
}
