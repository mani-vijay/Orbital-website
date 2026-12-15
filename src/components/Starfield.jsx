import { useEffect, useRef } from 'react'

export default function Starfield() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, raf
    const mouse = { x: 0, y: 0 }
    let stars = []
    const resize = () => {
      w = c.width = window.innerWidth
      h = c.height = window.innerHeight
      stars = Array.from({ length: Math.min(260, Math.floor((w * h) / 6000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        t: Math.random() * Math.PI * 2,
      }))
    }
    const move = (e) => {
      mouse.x = (e.clientX / w - 0.5) * 2
      mouse.y = (e.clientY / h - 0.5) * 2
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const sy = window.scrollY
      for (const s of stars) {
        s.t += 0.02
        const x = (s.x - mouse.x * 20 * s.z + w) % w
        const y = (((s.y - sy * 0.15 * s.z - mouse.y * 20 * s.z) % h) + h) % h
        ctx.globalAlpha = 0.4 + Math.sin(s.t) * 0.3 * s.z
        ctx.fillStyle = s.z > 0.8 ? '#a5f3fc' : '#fff'
        ctx.beginPath()
        ctx.arc(x, y, s.z * 1.6, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', move)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', move)
    }
  }, [])
  return <canvas ref={ref} className="starfield" />
}
