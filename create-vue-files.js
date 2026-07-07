const fs = require('fs');

const headerContent = `<template>
  <header class="header" :class="{ scrolled: isScrolled }">
    <div class="container">
      <div class="header-inner">
        <router-link to="/" class="logo">
          <img src="@/assets/images/logo/48b96f22-c7f7-40b8-ac40-d9ac1f0bcf75-removebg-preview.png" alt="Top Wise Choice" class="logo-img">
          <div class="logo-text">
            <span class="logo-text-main">{{ t("brand_name") }}</span>
            <span class="logo-text-sub">TOP WISE CHOICE</span>
          </div>
        </router-link>
        
        <nav class="nav">
          <ul class="nav-links">
            <li><router-link to="/" class="nav-link" :class="{ active: currentRoute === '/' }">{{ t("nav_home") }}</router-link></li>
            <li><router-link to="/destinations" class="nav-link" :class="{ active: currentRoute === '/destinations' }">{{ t("nav_destinations") }}</router-link></li>
            <li><router-link to="/work-overseas" class="nav-link" :class="{ active: currentRoute === '/work-overseas' }">{{ t("nav_work") }}</router-link></li>
            <li><router-link to="/visa-services" class="nav-link" :class="{ active: currentRoute === '/visa-services' }">{{ t("nav_visa") }}</router-link></li>
            <li><router-link to="/for-employers" class="nav-link" :class="{ active: currentRoute === '/for-employers' }">{{ t("nav_service") }}</router-link></li>
            <li><router-link to="/about-us" class="nav-link" :class="{ active: currentRoute === '/about-us' }">{{ t("nav_about") }}</router-link></li>
            <li><router-link to="/contact-us" class="nav-link" :class="{ active: currentRoute === '/contact-us' }">{{ t("nav_contact") }}</router-link></li>
          </ul>
        </nav>
        
        <div class="header-actions">
          <div class="lang-switcher">
            <button class="lang-btn" :class="{ active: locale === 'en' }" @click="switchLang('en')">EN</button>
            <button class="lang-btn" :class="{ active: locale === 'zh' }" @click="switchLang('zh')">中文</button>
          </div>
          <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("contact_us") }}</router-link>
          <button class="mobile-menu-toggle" @click="toggleMobileMenu" aria-label="Toggle Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
    
    <div class="mobile-menu" :class="{ active: isMobileMenuOpen }">
      <ul class="mobile-nav-links">
        <li><router-link to="/" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_home") }}</router-link></li>
        <li><router-link to="/destinations" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_destinations") }}</router-link></li>
        <li><router-link to="/work-overseas" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_work") }}</router-link></li>
        <li><router-link to="/visa-services" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_visa") }}</router-link></li>
        <li><router-link to="/for-employers" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_service") }}</router-link></li>
        <li><router-link to="/about-us" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_about") }}</router-link></li>
        <li><router-link to="/contact-us" class="mobile-nav-link" @click="closeMobileMenu">{{ t("nav_contact") }}</router-link></li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t, locale } = useI18n()
const route = useRoute()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const currentRoute = computed(() => route.path)

const switchLang = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>`;

const footerContent = `<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <router-link to="/" class="logo">
            <img src="@/assets/images/logo/48b96f22-c7f7-40b8-ac40-d9ac1f0bcf75-removebg-preview.png" alt="Top Wise Choice" class="logo-img" style="height: 40px;">
            <div class="logo-text">
              <span class="logo-text-main" style="color: white;">{{ t("brand_name") }}</span>
              <span class="logo-text-sub">TOP WISE CHOICE</span>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>`;

const appContent = `<template>
  <div class="app">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
</script>`;

const homeContent = `<template>
  <div>
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-text">
            <div class="value-prop">
              <span class="value-prop-badge">{{ t("value_prop_badge") }}</span>
            </div>
            
            <h1>{{ t("hero_title") }}</h1>
            <p>{{ t("hero_subtitle") }}</p>
            
            <div class="country-filter">
              <p class="country-filter-label">{{ t("country_filter_label") }}</p>
              <div class="country-filter-tags">
                <router-link to="/destinations" class="country-tag">USA</router-link>
                <router-link to="/destinations" class="country-tag">Australia</router-link>
                <router-link to="/destinations" class="country-tag">Canada</router-link>
                <router-link to="/destinations" class="country-tag">UK</router-link>
                <router-link to="/destinations" class="country-tag">Ireland</router-link>
                <router-link to="/destinations" class="country-tag">New Zealand</router-link>
                <router-link to="/destinations" class="country-tag">Singapore</router-link>
                <router-link to="/destinations" class="country-tag more">{{ t("country_more") }} <i class="fas fa-arrow-right"></i></router-link>
              </div>
            </div>
            
            <div class="hero-cta">
              <router-link to="/contact-us" class="btn btn-primary btn-lg">{{ t("hero_cta_primary") }}</router-link>
              <router-link to="/for-employers" class="btn btn-secondary btn-lg">{{ t("hero_cta_secondary") }}</router-link>
            </div>
            
            <div class="hero-stats">
              <div class="hero-stat">
                <span class="hero-stat-value">500+</span>
                <span class="hero-stat-label">{{ t("stat_jobs") }}</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-value">2,000+</span>
                <span class="hero-stat-label">{{ t("stat_candidates") }}</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-value">15+</span>
                <span class="hero-stat-label">{{ t("stat_countries") }}</span>
              </div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-image">
              <img src="@/assets/images/hero/professional-meeting.jpg" alt="Professional meeting">
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="quick-services">
      <div class="container">
        <div class="quick-services-grid">
          <router-link to="/work-overseas" class="quick-service-card">
            <div class="quick-service-icon"><i class="fas fa-briefcase"></i></div>
            <div class="quick-service-content">
              <h3>{{ t("service_work_title") }}</h3>
            </div>
            <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
          </router-link>
          
          <router-link to="/intern-abroad" class="quick-service-card">
            <div class="quick-service-icon"><i class="fas fa-user-graduate"></i></div>
            <div class="quick-service-content">
              <h3>{{ t("service_intern_title") }}</h3>
            </div>
            <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
          </router-link>
          
          <router-link to="/global-programs" class="quick-service-card">
            <div class="quick-service-icon"><i class="fas fa-globe-americas"></i></div>
            <div class="quick-service-content">
              <h3>{{ t("service_programs_title") }}</h3>
            </div>
            <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
          </router-link>
        </div>
      </div>
    </section>

    <section class="section about" style="background-color: var(--color-gray-50);">
      <div class="container">
        <div class="section-header">
          <h2>{{ t("about_title") }}</h2>
          <p>{{ t("about_subtitle") }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>`;

fs.writeFileSync('src/components/Header.vue', headerContent, 'utf8');
fs.writeFileSync('src/components/Footer.vue', footerContent, 'utf8');
fs.writeFileSync('src/App.vue', appContent, 'utf8');
fs.writeFileSync('src/views/Home.vue', homeContent, 'utf8');

// Create other view files
const otherViews = ['Destinations', 'WorkOverseas', 'VisaServices', 'InternAbroad', 'GlobalPrograms', 'ForEmployers', 'AboutUs', 'ContactUs'];
otherViews.forEach(view => {
  const content = `<template><div class="page-${view.toLowerCase()}"><h1>${view}</h1></div></template><script setup>import { useI18n } from 'vue-i18n'; const { t } = useI18n();</script>`;
  fs.writeFileSync(`src/views/${view}.vue`, content, 'utf8');
});

console.log('All Vue files created successfully!');