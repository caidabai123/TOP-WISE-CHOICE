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
  mounted(el, binding) {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const animationClass = binding.value || "animate-fade-in-up"
          el.classList.add(animationClass)
          observer.unobserve(el)
        }
      })
    }, options)

    observer.observe(el)
  }
})

app.directive("scroll-animate-stagger", {
  mounted(el, binding) {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = el.children
          const animationClass = binding.value || "animate-fade-in-up"
          const delay = binding.arg || 100

          Array.from(children).forEach((child, index) => {
            child.style.opacity = "0"
            child.style.transform = "translateY(30px)"
            setTimeout(() => {
              child.classList.add(animationClass)
              child.style.opacity = "1"
              child.style.transform = "translateY(0)"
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
