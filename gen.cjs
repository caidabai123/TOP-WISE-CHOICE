const fs = require('fs');

const header = `<template>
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
            <li><router-link to="/" class="nav-link">{{ t("nav_home") }}</router-link></li>
            <li><router-link to="/destinations" class="nav-link">{{ t("nav_destinations") }}</router-link></li>
            <li><router-link to="/work-overseas" class="nav-link">{{ t("nav_work") }}</router-link></li>
            <li><router-link to="/visa-services" class="nav-link">{{ t("nav_visa") }}</router-link></li>
            <li><router-link to="/for-employers" class="nav-link">{{ t("nav_service") }}</router-link></li>
            <li><router-link to="/about-us" class="nav-link">{{ t("nav_about") }}</router-link></li>
            <li><router-link to="/contact-us" class="nav-link">{{ t("nav_contact") }}</router-link></li>
          </ul>
        </nav>
        <div class="header-actions">
          <div class="lang-switcher">
            <button class="lang-btn" :class="{ active: locale === 'en' }" @click="switchLang('en')">EN</button>
            <button class="lang-btn" :class="{ active: locale === 'zh' }" @click="switchLang('zh')">中文</button>
          </div>
          <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("contact_us") }}</router-link>
          <button class="mobile-menu-toggle" @click="toggleMobileMenu"><span></span><span></span><span></span></button>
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
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
const { t, locale } = useI18n();
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const switchLang = (lang) => { locale.value = lang; localStorage.setItem("language", lang); };
const toggleMobileMenu = () => { isMobileMenuOpen.value = !isMobileMenuOpen.value; };
const closeMobileMenu = () => { isMobileMenuOpen.value = false; };
const handleScroll = () => { isScrolled.value = window.scrollY > 20; };
onMounted(() => { window.addEventListener("scroll", handleScroll); });
onUnmounted(() => { window.removeEventListener("scroll", handleScroll); });
</script>`;

const footer = `<template>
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
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>`;

const app = `<template>
  <div class="app">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>
<script setup>
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
</script>`;

const home = `<template>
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
                <router-link to="/destinations" class="country-tag more">{{ t("country_more") }}</router-link>
              </div>
            </div>
            <div class="hero-cta">
              <router-link to="/contact-us" class="btn btn-primary btn-lg">{{ t("hero_cta_primary") }}</router-link>
              <router-link to="/for-employers" class="btn btn-secondary btn-lg">{{ t("hero_cta_secondary") }}</router-link>
            </div>
            <div class="hero-stats">
              <div class="hero-stat"><span class="hero-stat-value">500+</span><span class="hero-stat-label">{{ t("stat_jobs") }}</span></div>
              <div class="hero-stat"><span class="hero-stat-value">2,000+</span><span class="hero-stat-label">{{ t("stat_candidates") }}</span></div>
              <div class="hero-stat"><span class="hero-stat-value">15+</span><span class="hero-stat-label">{{ t("stat_countries") }}</span></div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-image"><img src="@/assets/images/hero/professional-meeting.jpg" alt="Professional meeting"></div>
          </div>
        </div>
      </div>
    </section>
    <section class="quick-services">
      <div class="container">
        <div class="quick-services-grid">
          <router-link to="/work-overseas" class="quick-service-card"><div class="quick-service-icon"><i class="fas fa-briefcase"></i></div><div class="quick-service-content"><h3>{{ t("service_work_title") }}</h3></div></router-link>
          <router-link to="/intern-abroad" class="quick-service-card"><div class="quick-service-icon"><i class="fas fa-user-graduate"></i></div><div class="quick-service-content"><h3>{{ t("service_intern_title") }}</h3></div></router-link>
          <router-link to="/global-programs" class="quick-service-card"><div class="quick-service-icon"><i class="fas fa-globe-americas"></i></div><div class="quick-service-content"><h3>{{ t("service_programs_title") }}</h3></div></router-link>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup>
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>`;

fs.writeFileSync('src/components/Header.vue', header, 'utf8');
fs.writeFileSync('src/components/Footer.vue', footer, 'utf8');
fs.writeFileSync('src/App.vue', app, 'utf8');
fs.writeFileSync('src/views/Home.vue', home, 'utf8');

const views = ['Destinations', 'WorkOverseas', 'VisaServices', 'InternAbroad', 'GlobalPrograms', 'ForEmployers', 'AboutUs', 'ContactUs'];
views.forEach(v => {
  fs.writeFileSync(`src/views/${v}.vue`, `<template><div><h1>${v}</h1></div></template><script setup>import { useI18n } from "vue-i18n";const { t } = useI18n();</script>`, 'utf8');
});

console.log('Files generated');