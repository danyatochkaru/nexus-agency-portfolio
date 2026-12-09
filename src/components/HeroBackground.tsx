import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useUiStore } from '../store/useUiStore'

const WIDTH = 26
const HEIGHT = 16
const TILT = -0.42

const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uStrength;
uniform float uSize;

varying float vWave;

void main() {
  vec3 pos = position;

  float wave =
    sin(pos.x * 0.85 + uTime * 0.9) * 0.45 +
    cos(pos.y * 0.65 + uTime * 0.6) * 0.35;

  float dist = distance(pos.xy, uMouse);
  float ripple = sin(dist * 2.4 - uTime * 3.5) * exp(-dist * 0.42) * uStrength;

  pos.z += wave * 0.55 + ripple * 0.85;
  vWave = wave + ripple;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = uSize * (100.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
}
`

const fragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;

varying float vWave;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float alpha = smoothstep(0.5, 0.08, d) * uOpacity;
  vec3 color = mix(uColorA, uColorB, clamp(vWave * 0.5 + 0.5, 0.0, 1.0));
  gl_FragColor = vec4(color, alpha);
}
`

export default function HeroBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)
  const theme = useUiStore((s) => s.theme)
  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return // WebGL недоступен — останутся градиентные пятна из разметки
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const canvas = renderer.domElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    mount.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
    camera.position.set(0, 0, 11)

    const geometry = new THREE.PlaneGeometry(WIDTH, HEIGHT, 130, 80)
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uStrength: { value: 0 },
        uSize: { value: 0.95 },
        uColorA: { value: new THREE.Color('#e879f9') },
        uColorB: { value: new THREE.Color('#22d3ee') },
        uOpacity: { value: 0.6 },
      },
    })
    materialRef.current = material

    const points = new THREE.Points(geometry, material)
    points.rotation.x = TILT
    scene.add(points)

    const rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1).applyEuler(points.rotation), 0)
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const hit = new THREE.Vector3()
    const mouseTarget = new THREE.Vector2(0, 0)
    const mouse = material.uniforms.uMouse.value as THREE.Vector2
    let pointerActive = false
    let strength = 0

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      ndc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      )
      raycaster.setFromCamera(ndc, camera)
      if (raycaster.ray.intersectPlane(rayPlane, hit)) {
        points.worldToLocal(hit)
        mouseTarget.set(
          THREE.MathUtils.clamp(hit.x, -WIDTH / 2, WIDTH / 2),
          THREE.MathUtils.clamp(hit.y, -HEIGHT / 2, HEIGHT / 2),
        )
        pointerActive = true
      }
    }
    const onPointerOut = () => {
      pointerActive = false
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerOut)

    const resize = () => {
      const { clientWidth, clientHeight } = mount
      if (clientWidth === 0 || clientHeight === 0) return
      renderer.setSize(clientWidth, clientHeight, false)
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()

    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      material.uniforms.uTime.value = clock.getElapsedTime()
      mouse.lerp(mouseTarget, 0.08)
      strength += ((pointerActive ? 1 : 0) - strength) * 0.05
      material.uniforms.uStrength.value = strength

      camera.position.x += (mouse.x * 0.08 - camera.position.x) * 0.03
      camera.position.y += (-mouse.y * 0.05 - camera.position.y) * 0.03
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    if (reduceMotion.current) {
      material.uniforms.uTime.value = 3
      renderer.render(scene, camera) // один статичный кадр
    } else {
      rafId = requestAnimationFrame(animate)
    }

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerOut)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (canvas.parentNode === mount) mount.removeChild(canvas)
    }
  }, [])

  // Цвета и прозрачность зависят от темы
  useEffect(() => {
    const material = materialRef.current
    if (!material) return
    const dark = theme === 'dark'
    material.uniforms.uColorA.value.set(dark ? '#e879f9' : '#7c3aed')
    material.uniforms.uColorB.value.set(dark ? '#22d3ee' : '#0e7490')
    material.uniforms.uOpacity.value = dark ? 0.6 : 0.35
    material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending
    material.needsUpdate = true
  }, [theme])

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  )
}
