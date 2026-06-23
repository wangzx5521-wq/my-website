import { useEffect, useRef, useState } from 'react'

type ThemeMode = 'light' | 'dark'

type Particle = {
  x: number
  y: number
  radius: number
  opacity: number
}

type HeroSectionProps = {
  theme: ThemeMode
  onToggleTheme: () => void
}

type Project = {
  name: string
  insight: string
  screenshot: string
  githubUrl: string
}

const particles: Particle[] = [
  { x: 0.08, y: 0.18, radius: 2.5, opacity: 0.32 },
  { x: 0.16, y: 0.64, radius: 1.8, opacity: 0.22 },
  { x: 0.28, y: 0.3, radius: 3.2, opacity: 0.24 },
  { x: 0.42, y: 0.14, radius: 2.2, opacity: 0.28 },
  { x: 0.56, y: 0.24, radius: 3, opacity: 0.2 },
  { x: 0.68, y: 0.44, radius: 1.8, opacity: 0.26 },
  { x: 0.8, y: 0.2, radius: 3.2, opacity: 0.18 },
  { x: 0.88, y: 0.72, radius: 2.4, opacity: 0.24 },
]

const projects: Project[] = [
  {
    name: 'Portfolio System',
    insight: '将个人介绍、作品展示和联系入口整合为一个清晰的信息流，强调首屏转化和浏览路径。',
    screenshot:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%230f172a"/%3E%3Ccircle cx="640" cy="120" r="180" fill="%230ea5e9" opacity="0.35"/%3E%3Crect x="72" y="86" width="420" height="42" rx="21" fill="%23e0f2fe" opacity="0.95"/%3E%3Crect x="72" y="166" width="560" height="180" rx="28" fill="%231e293b"/%3E%3Crect x="112" y="210" width="300" height="22" rx="11" fill="%237dd3fc"/%3E%3Crect x="112" y="260" width="420" height="18" rx="9" fill="%23cbd5e1" opacity="0.65"/%3E%3C/svg%3E',
    githubUrl: 'https://github.com/',
  },
  {
    name: 'Design Token Lab',
    insight: '探索主题变量、暗黑模式和组件视觉规范，让界面在不同场景下保持一致的品牌表达。',
    screenshot:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%23f8fafc"/%3E%3Crect x="80" y="72" width="640" height="356" rx="36" fill="%23e0f2fe"/%3E%3Ccircle cx="220" cy="218" r="70" fill="%230284c7" opacity="0.85"/%3E%3Ccircle cx="400" cy="218" r="70" fill="%2338bdf8" opacity="0.85"/%3E%3Ccircle cx="580" cy="218" r="70" fill="%230f172a" opacity="0.9"/%3E%3Crect x="180" y="330" width="440" height="24" rx="12" fill="%230f172a" opacity="0.24"/%3E%3C/svg%3E',
    githubUrl: 'https://github.com/',
  },
  {
    name: 'Frontend Performance Kit',
    insight: '围绕图片懒加载、首屏资源控制和交互反馈建立性能友好的前端实践样板。',
    screenshot:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%23082233"/%3E%3Cpath d="M120 360 C220 180 340 280 430 170 C520 60 620 130 700 80" fill="none" stroke="%237dd3fc" stroke-width="18" stroke-linecap="round"/%3E%3Crect x="92" y="92" width="150" height="48" rx="24" fill="%23e0f2fe" opacity="0.92"/%3E%3Crect x="92" y="164" width="250" height="22" rx="11" fill="%237dd3fc" opacity="0.6"/%3E%3Crect x="92" y="206" width="190" height="22" rx="11" fill="%237dd3fc" opacity="0.35"/%3E%3C/svg%3E',
    githubUrl: 'https://github.com/',
  },
  {
    name: 'OpenSpec Workflow Demo',
    insight: '用规格驱动方式组织 proposal、design、spec 和 tasks，让个人项目迭代过程更可追踪。',
    screenshot:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"%3E%3Crect width="800" height="500" fill="%230f172a"/%3E%3Crect x="96" y="80" width="190" height="120" rx="24" fill="%23bae6fd"/%3E%3Crect x="330" y="80" width="190" height="120" rx="24" fill="%237dd3fc"/%3E%3Crect x="564" y="80" width="140" height="120" rx="24" fill="%230ea5e9"/%3E%3Cpath d="M286 140 H330 M520 140 H564 M190 200 V300 H610 V200" fill="none" stroke="%23e0f2fe" stroke-width="10" stroke-linecap="round"/%3E%3Crect x="170" y="300" width="440" height="96" rx="24" fill="%231e293b" stroke="%237dd3fc" stroke-width="6"/%3E%3C/svg%3E',
    githubUrl: 'https://github.com/',
  },
]

function getStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'

  try {
    const stored = window.localStorage.getItem('theme-mode')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function NavigationBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-slate-300/70 bg-white/85 px-4 text-slate-950 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/80 dark:text-white sm:px-6">
        <a href="#home" className="shrink-0 text-sm font-bold tracking-[0.24em] text-slate-950 dark:text-white">
          WZX
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-2 text-sm font-medium sm:gap-5">
          <a href="#home" className="rounded-full px-2.5 py-2 text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white sm:px-3">
            首页
          </a>
          <a href="#projects" className="rounded-full px-2.5 py-2 text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white sm:px-3">
            项目
          </a>
          <a href="#contact" className="rounded-full px-2.5 py-2 text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white sm:px-3">
            联系我
          </a>
        </nav>
      </div>
    </header>
  )
}

function ParticleCanvas({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const pixelRatio = window.devicePixelRatio || 1
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.floor(width * pixelRatio)
    canvas.height = Math.floor(height * pixelRatio)
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.clearRect(0, 0, width, height)

    const color = theme === 'dark' ? '125, 211, 252' : '2, 132, 199'
    particles.forEach((particle) => {
      context.beginPath()
      context.fillStyle = `rgba(${color}, ${particle.opacity})`
      context.arc(width * particle.x, height * particle.y, particle.radius, 0, Math.PI * 2)
      context.fill()
    })
  }, [theme])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}

function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 bg-white px-6 py-24 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-cyan-300">Projects</p>
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">精选项目</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 dark:text-slate-300">
              这些项目展示了我在产品体验、前端工程、设计系统和规格驱动开发上的实践。
            </p>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">4 featured projects</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 text-slate-950 hover:-translate-y-1 hover:border-sky-400 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:border-cyan-300/60 dark:hover:bg-slate-900/80"
            >
              <img src={project.screenshot} alt={`${project.name} screenshot`} loading="lazy" className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold tracking-tight">{project.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-300">{project.insight}</p>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:border-sky-500 hover:text-sky-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-cyan-300 dark:hover:text-cyan-200"
                >
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  const portrait =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 900"%3E%3Cdefs%3E%3ClinearGradient id="bg" x1="0" y1="0" x2="1" y2="1"%3E%3Cstop stop-color="%230f172a"/%3E%3Cstop offset="1" stop-color="%230ea5e9"/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="720" height="900" fill="url(%23bg)"/%3E%3Ccircle cx="360" cy="310" r="122" fill="%23e0f2fe" opacity="0.95"/%3E%3Cpath d="M190 760c28-172 100-258 170-258s142 86 170 258" fill="%23e0f2fe" opacity="0.9"/%3E%3Cpath d="M202 188c64-76 238-96 318 10" fill="none" stroke="%237dd3fc" stroke-width="24" stroke-linecap="round" opacity="0.7"/%3E%3Crect x="96" y="92" width="528" height="716" rx="42" fill="none" stroke="%23bae6fd" stroke-width="10" opacity="0.42"/%3E%3C/svg%3E'

  return (
    <section className="bg-slate-50 px-6 py-24 text-slate-950 dark:bg-slate-900 dark:text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-cyan-300">About</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
            <img src={portrait} alt="Wang Zhongxin portrait" loading="lazy" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">关于我</h2>
            <div className="mt-8 space-y-6 text-base leading-8 text-slate-700 dark:text-slate-300">
              <p>我是一名前端工程师，关注产品体验、界面表达和工程质量之间的平衡，喜欢把复杂的信息整理成清晰、可使用、可持续迭代的 Web 产品。</p>
              <p>在工作方式上，我重视规格驱动、组件化设计和性能意识，希望每一次交互、每一个布局和每一处视觉细节都能服务于真实的用户目标。</p>
              <p>这个个人品牌站是我的长期展示空间，用来沉淀项目、方法论和审美判断，也记录我如何把想法转化为稳定、有表达力的数字作品。</p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-full border border-sky-200 bg-white px-6 py-4 text-center text-lg font-semibold tracking-[0.4em] text-sky-700 dark:border-cyan-300/20 dark:bg-slate-950 dark:text-cyan-200">
          赋范空间
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-slate-50 px-6 py-24 text-slate-950 dark:bg-slate-900 dark:text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-cyan-300">Contact</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">联系我</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 dark:text-slate-300">
          如果你想交流项目、合作机会或前端工程实践，可以从这里开始联系我。
        </p>
      </div>
    </section>
  )
}

function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const isDark = theme === 'dark'

  return (
    <section id="home" className="relative min-h-screen scroll-mt-24 overflow-hidden bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_34%),linear-gradient(135deg,#f8fbff_0%,#e0f2fe_44%,#bae6fd_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.2),transparent_34%),linear-gradient(135deg,#020617_0%,#0f172a_46%,#082f49_100%)] dark:text-white">
      <ParticleCanvas theme={theme} />

      <div className="pointer-events-none absolute inset-x-6 top-8 h-px bg-slate-900/10 dark:bg-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-8 right-6 w-px bg-slate-900/10 dark:bg-white/10" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.5em] text-sky-700 dark:text-cyan-300">
              Personal Brand
            </p>
            <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-7xl lg:text-8xl">
              Wang Zhongxin
            </h1>
            <p className="mt-6 text-2xl font-semibold text-slate-800 dark:text-slate-100 sm:text-3xl">
              Frontend Engineer
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-200 sm:text-xl lg:mx-0">
              I build elegant, fast, and thoughtful web experiences that turn ideas into products people enjoy using.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-[2rem] border border-slate-300/70 bg-white/85 p-8 text-slate-950 backdrop-blur-md dark:border-cyan-300/20 dark:bg-slate-950/65 dark:text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700 dark:text-cyan-300">
                Hero Section
              </p>
              <div className="mt-6 space-y-4 text-sm leading-6 text-slate-700 dark:text-slate-200">
                <p>全屏高度首屏，姓名、职业和简介居中展示。</p>
                <p>CSS 渐变背景叠加 Canvas 粒子层，保持科技感但不遮挡内容。</p>
                <p>主 CTA 会引导你继续查看项目展示区。</p>
              </div>

              <a
                href="#projects"
                className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full border border-slate-950 bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800 dark:border-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                查看项目
              </a>
              <button
                type="button"
                onClick={onToggleTheme}
                className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {isDark ? 'Switch to Light' : 'Switch to Dark'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme())
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)

    try {
      window.localStorage.setItem('theme-mode', theme)
    } catch {
      return
    }
  }, [isDark, theme])

  return (
    <main className={isDark ? 'dark' : ''}>
      <NavigationBar />
      <HeroSection theme={theme} onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))} />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
