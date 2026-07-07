import { createApp, nextTick } from "vue"
import App from "./App.vue"
import router from "./router"
import i18n from "./i18n"
import "./style.css"

const normalizeHashRoute = () => {
  if (typeof window === "undefined" || typeof window.location === "undefined") return

  const { pathname, hash, search, origin } = window.location
  const base = import.meta.env.BASE_URL || '/'

  if (pathname === "/" || pathname === "/index.html" || pathname === base || pathname === base.replace(/\/$/, '')) return

  let normalizedPath = pathname.replace(/^\/+|\/+$/g, "")
  
  const basePath = base.replace(/\/$/, '').replace(/^\//, '')
  if (basePath && normalizedPath.startsWith(basePath)) {
    normalizedPath = normalizedPath.substring(basePath.length)
  }
  
  if (!normalizedPath) return

  const normalizedHash = hash && hash !== "#/" ? hash.replace(/^#/, "") : `/${normalizedPath}`
  const searchPart = search || ""
  window.history.replaceState({}, "", `${origin}${base}#${normalizedHash}${searchPart}`)
}

const forceScrollTop = () => {
  if (typeof window === "undefined") return

  window.scrollTo(0, 0)
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual"
}

normalizeHashRoute()

const app = createApp(App)
app.use(router)
app.use(i18n)

app.config.globalProperties.$baseUrl = import.meta.env.BASE_URL

app.directive("scroll-animate", {
  beforeMount(el) {
    el.classList.add('scroll-animate-target')
  },
  mounted(el, binding) {
    const options = {
      root: null,
      rootMargin: "-50px",
      threshold: 0.1
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const animationClass = binding.value || "animate-fade-in-up"
          requestAnimationFrame(() => {
            el.classList.add(animationClass)
          })
          observer.unobserve(el)
        }
      })
    }, options)

    observer.observe(el)

    setTimeout(() => {
      const rect = el.getBoundingClientRect()
      const isInView = rect.top < window.innerHeight && rect.bottom > 0
      if (isInView) {
        const animationClass = binding.value || "animate-fade-in-up"
        el.classList.add(animationClass)
        observer.unobserve(el)
      }
    }, 100)
  }
})

app.directive("scroll-animate-stagger", {
  beforeMount(el) {
    Array.from(el.children).forEach(child => {
      child.classList.add('scroll-animate-target')
    })
  },
  mounted(el, binding) {
    const options = {
      root: null,
      rootMargin: "-50px",
      threshold: 0.1
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = el.children
          const animationClass = binding.value || "animate-fade-in-up"
          const delay = binding.arg || 150

          Array.from(children).forEach((child, index) => {
            setTimeout(() => {
              requestAnimationFrame(() => {
                child.classList.add(animationClass)
              })
            }, index * delay)
          })

          observer.unobserve(el)
        }
      })
    }, options)

    observer.observe(el)
  }
})

router.afterEach(() => {
  nextTick(() => {
    requestAnimationFrame(forceScrollTop)
  })
})

app.mount("#app")
