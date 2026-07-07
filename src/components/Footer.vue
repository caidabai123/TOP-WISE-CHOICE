<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-grid">
          <div class="footer-brand">
            <router-link to="/" class="logo">
              <img
                src="/images/logo/48b96f22-c7f7-40b8-ac40-d9ac1f0bcf75-removebg-preview.png"
                alt="Top Wise Choice"
                class="logo-img"
                style="height: 40px"
              />
              <div class="logo-text">
                <span class="logo-text-main" style="color: white">{{ t("brand_name") }}</span>
                <span class="logo-text-sub">TOP WISE CHOICE</span>
              </div>
            </router-link>
            <p>{{ t("footer_tagline") }}</p>
            <div class="footer-social">
              <a href="#" class="social-link"><i class="fab fa-weixin" aria-hidden="true"></i></a>
              <a href="#" class="social-link"><i class="fab fa-linkedin-in" aria-hidden="true"></i></a>
              <a href="mailto:contact@datangcapital.com.au" class="social-link"><i class="fas fa-envelope" aria-hidden="true"></i></a>
            </div>
          </div>

          <div class="footer-column">
            <h4>{{ t("footer_services") }}</h4>
            <ul class="footer-links">
              <li><router-link to="/work-overseas">{{ t("nav_work") }}</router-link></li>
              <li><router-link to="/visa-services">{{ t("nav_visa") }}</router-link></li>
              <li><router-link to="/for-employers">{{ t("nav_service") }}</router-link></li>
              <li><router-link to="/destinations">{{ t("nav_destinations") }}</router-link></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4>{{ t("footer_company") }}</h4>
            <ul class="footer-links">
              <li><router-link to="/about-us">{{ t("nav_about") }}</router-link></li>
              <li><a href="#">{{ t("footer_news") }}</a></li>
              <li><a href="#">{{ t("footer_success_stories") }}</a></li>
              <li><a href="#">{{ t("footer_disclaimer") }}</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h4>{{ t("footer_contact") }}</h4>
            <div class="footer-contact-item">
              <i class="fas fa-envelope"></i>
              <span>contact@datangcapital.com.au</span>
            </div>
            <div class="footer-contact-item">
              <i class="fas fa-phone"></i>
              <span>+61 2 8211 0688</span>
            </div>
            <div class="footer-contact-item">
              <i class="fab fa-weixin"></i>
              <span>AusHarvey</span>
            </div>
            <div class="footer-contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>{{ t('footer_address') }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>{{ t("footer_copyright") }}</p>
        <div class="footer-bottom-links">
          <a href="#">{{ t("footer_privacy") }}</a>
          <a href="#">{{ t("footer_terms") }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>
