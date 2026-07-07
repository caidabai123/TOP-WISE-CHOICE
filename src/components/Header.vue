<template>
  <header class="header" :class="{ scrolled: isScrolled }">
    <div class="container">
      <div class="header-inner">
        <router-link to="/" class="logo">
          <img src="/images/logo/48b96f22-c7f7-40b8-ac40-d9ac1f0bcf75-removebg-preview.png" alt="Top Wise Choice" class="logo-img" />
          <div class="logo-text">
            <span class="logo-text-main">{{ t("brand_name") }}</span>
            <span class="logo-text-sub">TOP WISE CHOICE</span>
          </div>
        </router-link>

        <nav class="nav" aria-label="Main Navigation">
          <ul class="nav-links">
            <li v-for="link in navLinks" :key="link.to">
              <router-link
                :to="link.to"
                class="nav-link"
                :class="{ active: isActive(link.to) }"
                :data-i18n-key="link.key"
              >
                {{ t(link.key) }}
              </router-link>
            </li>
          </ul>
        </nav>

        <div class="header-actions">
          <div class="lang-switcher">
            <button
              class="lang-btn"
              :class="{ active: locale === 'en' }"
              @click="setLocale('en')"
            >
              EN
            </button>
            <button
              class="lang-btn"
              :class="{ active: locale === 'zh' }"
              @click="setLocale('zh')"
            >
              中文
            </button>
          </div>
          <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("contact_us") }}</router-link>
          <button
            class="mobile-menu-toggle"
            type="button"
            aria-label="Toggle Menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-menu" :class="{ active: mobileMenuOpen }">
      <ul class="mobile-nav-links">
        <li v-for="link in navLinks" :key="link.to">
          <router-link
            :to="link.to"
            class="mobile-nav-link"
            :class="{ active: isActive(link.to) }"
            @click="mobileMenuOpen = false"
          >
            {{ t(link.key) }}
            <span class="mobile-nav-link-en">{{ t(link.key + '_en') }}</span>
          </router-link>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute } from "vue-router"

const { t, locale } = useI18n()
const route = useRoute()
const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { to: "/", key: "nav_home" },
  { to: "/destinations", key: "nav_destinations" },
  { to: "/work-overseas", key: "nav_work" },
  { to: "/visa-services", key: "nav_visa" },
  { to: "/for-employers", key: "nav_service" },
  { to: "/about-us", key: "nav_about" },
  { to: "/contact-us", key: "nav_contact" },
]

const isActive = (path) => {
  if (path === "/") return route.path === "/"
  return route.path === path || route.path.startsWith(`${path}/`)
}

const setLocale = (value) => {
  locale.value = value
  if (typeof window !== "undefined") {
    window.localStorage.setItem("language", value)
    document.documentElement.lang = value === "zh" ? "zh-CN" : "en"
  }
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 50
}

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  },
)

onMounted(() => {
  const saved = window.localStorage.getItem("language")
  if (saved === "en" || saved === "zh") {
    locale.value = saved
  }
  document.documentElement.lang = locale.value === "zh" ? "zh-CN" : "en"
  window.addEventListener("scroll", onScroll)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll)
})
</script>
