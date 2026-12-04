import { DirectionalLight, HemisphereLight, Mesh, OrthographicCamera, Scene, Vector3, WebGLRenderer, type MeshStandardMaterial } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { oldHouseAsset } from './media'

export async function mountPuppet(canvas: HTMLCanvasElement, signal: AbortSignal, onLoss: () => void) {
  // The double-clickable HTML export carries the same GLB inside the document.
  const embedded = document.getElementById('old-house-glb')?.textContent
  const response = await fetch(embedded ? 'data:model/gltf-binary;base64,' + embedded : oldHouseAsset('old-house-protagonist.glb'), { signal })
  if (!response.ok) throw new Error('Model unavailable')
  const { scene: puppet } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '')
  function releasePuppet() {
    puppet.traverse(object => {
      if (!(object instanceof Mesh)) return
      object.geometry.dispose()
      const materials: MeshStandardMaterial[] = Array.isArray(object.material) ? object.material : [object.material]
      for (const material of materials) {
        material.map?.dispose()
        material.dispose()
      }
    })
  }
  if (signal.aborted) { releasePuppet(); return }
  let renderer: WebGLRenderer
  try { renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' }) }
  catch (error) { releasePuppet(); throw error }
  renderer.setClearColor(0, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  const key = new DirectionalLight(0xffe5c9, 2.0)
  const fill = new DirectionalLight(0x4e3e5c, 1.8)
  key.position.set(-2, 3, 4)
  fill.position.set(3, 1.2, -1)
  scene.add(puppet, key, fill, new HemisphereLight(0xfff3e5, 0xc8a8ad, 1.65))

  const camera = new OrthographicCamera(-.04, .04, .04, -.04, .001, 1)
  camera.position.set(.052, .025, .19)
  const controls = new OrbitControls(camera, canvas)
  controls.enableZoom = false
  controls.enablePan = false
  controls.enableDamping = true
  controls.dampingFactor = .12
  controls.minPolarAngle = Math.PI * .17
  controls.maxPolarAngle = Math.PI * .82
  controls.update()
  controls.saveState()
  canvas.style.touchAction = 'pan-y'
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let automatic = !motion.matches
  let dragging = false
  let visible = false
  let frame = 0
  let lastTime = 0
  const draw = () => renderer.render(scene, camera)
  function tick(now: number) {
    const delta = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0
    lastTime = now
    controls.update(delta)
    if (automatic && !dragging && delta > 0) {
      puppet.rotation.y += delta * .13
      draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function visibility() {
    cancelAnimationFrame(frame)
    lastTime = 0
    if (visible && !document.hidden && !signal.aborted) frame = requestAnimationFrame(tick)
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visibility() })
  observer.observe(canvas)
  document.addEventListener('visibilitychange', visibility, { signal })
  controls.addEventListener('start', () => { dragging = true })
  controls.addEventListener('end', () => { dragging = false })
  controls.addEventListener('change', draw)
  function resize() {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const half = .036
    camera.left = -half * width / height
    camera.right = -camera.left
    camera.top = half
    camera.bottom = -half
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    draw()
  }
  const size = new ResizeObserver(resize)
  size.observe(canvas)
  resize()
  canvas.addEventListener('webglcontextlost', onLoss, { signal, once: true })
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame)
    size.disconnect()
    observer.disconnect()
    controls.removeEventListener('change', draw)
    controls.dispose()
    releasePuppet()
    renderer.dispose()
    renderer.forceContextLoss()
  }, { once: true })
  return {
    rotate(angle: number) {
      const offset = camera.position.clone().sub(controls.target).applyAxisAngle(new Vector3(0, 1, 0), angle)
      camera.position.copy(controls.target).add(offset)
      controls.update()
      draw()
    },
    zoom(value: number) {
      camera.zoom = value
      camera.updateProjectionMatrix()
      draw()
    },
    reset() { puppet.rotation.y = 0; controls.reset(); draw() },
    spin(value: boolean) { automatic = value },
  }
}
