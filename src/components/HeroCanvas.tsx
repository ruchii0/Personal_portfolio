import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/motion'

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const reduced = prefersReducedMotion()
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    )
    camera.position.set(0, 0, 7.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const knotGeometry = new THREE.TorusKnotGeometry(1.42, 0.36, 180, 32, 2, 3)
    const solidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#141418'),
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      reflectivity: 0.9,
    })
    const solidMesh = new THREE.Mesh(knotGeometry, solidMaterial)
    group.add(solidMesh)

    const wireGeometry = new THREE.TorusKnotGeometry(1.42, 0.372, 110, 14, 2, 3)
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C8B89E'),
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    })
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial)
    group.add(wireMesh)

    const ringGeo1 = new THREE.TorusGeometry(2.55, 0.006, 12, 140)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#C8B89E'),
      transparent: true,
      opacity: 0.22,
    })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.x = Math.PI * 0.38
    ring1.rotation.y = Math.PI * 0.14
    group.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(2.92, 0.004, 12, 140)
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#F2EFE9'),
      transparent: true,
      opacity: 0.1,
    })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.z = Math.PI * 0.2
    group.add(ring2)

    const ambient = new THREE.AmbientLight('#f2efe9', 0.32)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#e6d4b5', 3.4)
    keyLight.position.set(4.5, 4.5, 5.5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#b9c6d8', 2.4)
    rimLight.position.set(-5.2, -2.5, -2.5)
    scene.add(rimLight)

    const bottomFill = new THREE.PointLight('#c8b89e', 14, 14, 2)
    bottomFill.position.set(0, -3.5, 3.5)
    scene.add(bottomFill)

    let targetMouseX = 0
    let targetMouseY = 0
    let currentMouseX = 0
    let currentMouseY = 0
    let isVisible = true

    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return
      const width = container.clientWidth
      const height = Math.max(container.clientHeight, 1)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    })
    resizeObserver.observe(container)

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.01 }
    )
    visibilityObserver.observe(container)

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)

      if (reduced) {
        group.rotation.set(0.32, 0.55, 0)
        renderer?.render(scene, camera)
        return
      }

      if (isVisible) {
        currentMouseX += (targetMouseX - currentMouseX) * 0.05
        currentMouseY += (targetMouseY - currentMouseY) * 0.05

        group.rotation.y = elapsed * 0.14 + currentMouseX * 0.35 + scrollRatio * 0.9
        group.rotation.x = 0.28 + Math.sin(elapsed * 0.22) * 0.08 + currentMouseY * 0.22 + scrollRatio * 0.3
        ring1.rotation.z = elapsed * 0.08
        ring2.rotation.y = -elapsed * 0.06
        group.position.y = Math.sin(elapsed * 0.45) * 0.08 - scrollRatio * 0.35

        renderer?.render(scene, camera)
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      knotGeometry.dispose()
      solidMaterial.dispose()
      wireGeometry.dispose()
      wireMaterial.dispose()
      ringGeo1.dispose()
      ringMat1.dispose()
      ringGeo2.dispose()
      ringMat2.dispose()
      renderer?.dispose()
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full select-none"
    />
  )
}
