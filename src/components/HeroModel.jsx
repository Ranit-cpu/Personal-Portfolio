// HeroModel.jsx — no separate CSS module needed; all styles are inline
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const modelStyle = {
  position: 'absolute',
  top: '50%',
  right: '0',
  transform: 'translateY(-50%)',
  width: 'clamp(320px, 42vw, 600px)',
  height: 'clamp(320px, 42vw, 600px)',
  pointerEvents: 'none',
  zIndex: 0,
  WebkitMaskImage:
    'radial-gradient(ellipse 80% 80% at 60% 50%, black 40%, transparent 100%)',
  maskImage:
    'radial-gradient(ellipse 80% 80% at 60% 50%, black 40%, transparent 100%)',
}

export default function HeroModel() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    /* ── Renderer ─────────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    /* ── Scene / Camera ──────────────────────────────────────── */
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 5)

    /* ── Colours ─────────────────────────────────────────────── */
    const TEAL   = new THREE.Color(0x1ef5be)
    const TEAL_D = new THREE.Color(0x0d7a5f)
    const WHITE  = new THREE.Color(0xe8eeec)

    /* ── Core icosahedron ────────────────────────────────────── */
    const icoGeo = new THREE.IcosahedronGeometry(1.35, 0)
    const icoMat = new THREE.MeshPhongMaterial({
      color: TEAL_D,
      emissive: new THREE.Color(0x0a2e24),
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      flatShading: true,
    })
    const ico = new THREE.Mesh(icoGeo, icoMat)
    scene.add(ico)

    /* ── Wireframe overlay ───────────────────────────────────── */
    const wireMat = new THREE.MeshBasicMaterial({
      color: TEAL,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    })
    const wire = new THREE.Mesh(icoGeo, wireMat)
    wire.scale.setScalar(1.002)
    scene.add(wire)

    /* ── Outer wireframe ─────────────────────────────────────── */
    const outerGeo = new THREE.IcosahedronGeometry(1.8, 1)
    const outerMat = new THREE.MeshBasicMaterial({
      color: TEAL,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    })
    const outer = new THREE.Mesh(outerGeo, outerMat)
    scene.add(outer)

    /* ── Orbiting rings ──────────────────────────────────────── */
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.008, 2, 120),
      new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.35 })
    )
    ring.rotation.x = Math.PI / 2.5
    scene.add(ring)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.005, 2, 120),
      new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.15 })
    )
    ring2.rotation.y = Math.PI / 3
    scene.add(ring2)

    /* ── Vertex glow dots ────────────────────────────────────── */
    const verts = icoGeo.attributes.position
    const dotGeo = new THREE.SphereGeometry(0.032, 6, 6)
    const dotMat = new THREE.MeshBasicMaterial({ color: WHITE })
    const dotGroup = new THREE.Group()
    const seen = new Set()
    for (let i = 0; i < verts.count; i++) {
      const key = `${verts.getX(i).toFixed(3)},${verts.getY(i).toFixed(3)},${verts.getZ(i).toFixed(3)}`
      if (seen.has(key)) continue
      seen.add(key)
      const dot = new THREE.Mesh(dotGeo, dotMat)
      dot.position.set(verts.getX(i), verts.getY(i), verts.getZ(i))
      dot.position.multiplyScalar(1.003)
      dotGroup.add(dot)
    }
    scene.add(dotGroup)

    /* ── Floating particles ──────────────────────────────────── */
    const PARTICLE_COUNT = 180
    const pPositions = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 2.4 + Math.random() * 1.6
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      pPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pPositions[i * 3 + 2] = r * Math.cos(phi)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const pMat = new THREE.PointsMaterial({
      color: TEAL,
      size: 0.025,
      transparent: true,
      opacity: 0.6,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    /* ── Lights ──────────────────────────────────────────────── */
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))
    const point1 = new THREE.PointLight(0x1ef5be, 2.5, 12)
    point1.position.set(3, 3, 3)
    scene.add(point1)
    const point2 = new THREE.PointLight(0x0d7a5f, 1.5, 10)
    point2.position.set(-3, -2, -2)
    scene.add(point2)

    /* ── Mouse parallax ──────────────────────────────────────── */
    let mouseX = 0, mouseY = 0
    const onMouseMove = (e) => {
      const rect = mount.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
      mouseY = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    /* ── Resize ──────────────────────────────────────────────── */
    const onResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('resize', onResize)

    /* ── Animation loop ──────────────────────────────────────── */
    let frameId
    const clock = new THREE.Clock()
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      ico.rotation.y = t * 0.18
      ico.rotation.x = t * 0.09
      wire.rotation.copy(ico.rotation)
      dotGroup.rotation.copy(ico.rotation)

      outer.rotation.y = -t * 0.07
      outer.rotation.z =  t * 0.04

      ring.rotation.z  =  t * 0.22
      ring2.rotation.x =  t * 0.15

      particles.rotation.y = t * 0.04
      particles.rotation.x = t * 0.02

      scene.rotation.y += (mouseX * 0.35 - scene.rotation.y) * 0.04
      scene.rotation.x += (-mouseY * 0.2  - scene.rotation.x) * 0.04

      const breathe = 1 + Math.sin(t * 0.8) * 0.018
      ico.scale.setScalar(breathe)
      wire.scale.setScalar(breathe * 1.002)
      dotGroup.scale.setScalar(breathe)

      wireMat.opacity = 0.38 + Math.sin(t * 1.2) * 0.17

      renderer.render(scene, camera)
    }
    animate()

    /* ── Cleanup ─────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} style={modelStyle} aria-hidden />
}