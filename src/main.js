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

router.afterEach(() => {
  nextTick(() => {
    requestAnimationFrame(forceScrollTop)
  })
})

app.mount("#app")
