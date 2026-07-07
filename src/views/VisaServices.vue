<template>
  <section class="brochure-hero">
    <div class="container">
      <div class="brochure-hero-content">
        <div class="brochure-badge">
          <i class="fas fa-globe-americas"></i>
          <span>{{ t("visa_badge_text") }}</span>
        </div>
        <h1>
          <span>{{ t("visa_hero_title") }}</span>
          <span>{{ t("visa_hero_subtitle") }}</span>
        </h1>
        <div class="brochure-countries">
          <div class="brochure-country"><img src="/images/flags/us.png" alt="USA"></div>
          <div class="brochure-country"><img src="/images/flags/au.png" alt="Australia"></div>
          <div class="brochure-country"><img src="/images/flags/ca.png" alt="Canada"></div>
          <div class="brochure-country"><img src="/images/flags/gb.png" alt="UK"></div>
          <div class="brochure-country"><img src="/images/flags/ie.png" alt="Ireland"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="features-bar">
    <div class="container">
      <div class="features-grid">
        <div class="feature-item">
          <div class="feature-icon"><i class="fas fa-file-signature"></i></div>
          <div class="feature-text">
            <h4>{{ t("visa_feature_bar1_title") }}</h4>
            <p>{{ t("visa_feature_bar1_desc") }}</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon"><i class="fas fa-building"></i></div>
          <div class="feature-text">
            <h4>{{ t("visa_feature_bar2_title") }}</h4>
            <p>{{ t("visa_feature_bar2_desc") }}</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon"><i class="fas fa-hands-helping"></i></div>
          <div class="feature-text">
            <h4>{{ t("visa_feature_bar3_title") }}</h4>
            <p>{{ t("visa_feature_bar3_desc") }}</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon"><i class="fas fa-shield-alt"></i></div>
          <div class="feature-text">
            <h4>{{ t("visa_feature_bar4_title") }}</h4>
            <p>{{ t("visa_feature_bar4_desc") }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="country-section" id="usa">
    <div class="container">
      <div class="country-header">
        <div class="country-flag-wrapper"><img src="/images/flags/us.png" alt="USA"></div>
        <h2>{{ t("visa_usa_title") }}</h2>
      </div>
      <div class="visa-grid">
        <div class="visa-card usa-visa">
          <div class="visa-card-image">
            <img src="/images/pages/usa-work.jpg" alt="USA Work">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_hot") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_us_j1_title") }}</h3>
            <p>{{ t("visa_us_j1_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_us_j1_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_us_j1_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_us_j1_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card usa-visa">
          <div class="visa-card-image">
            <img src="/images/pages/intern-abroad.jpg" alt="USA Internship">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_us_j1_intern_title") }}</h3>
            <p>{{ t("visa_us_j1_intern_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_us_j1_intern_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_us_j1_intern_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_us_j1_intern_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card usa-visa">
          <div class="visa-card-image">
            <img src="/images/hero/professional-meeting.jpg" alt="USA Training">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_us_j1_training_title") }}</h3>
            <p>{{ t("visa_us_j1_training_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_us_j1_training_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_us_j1_training_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_us_j1_training_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card usa-visa">
          <div class="visa-card-image">
            <img src="/images/pages/work-overseas.jpg" alt="USA Cultural Exchange">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_us_q1_title") }}</h3>
            <p>{{ t("visa_us_q1_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_us_q1_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_us_q1_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_us_q1_lang") }}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="country-section" id="australia">
    <div class="container">
      <div class="country-header">
        <div class="country-flag-wrapper"><img src="/images/flags/au.png" alt="Australia"></div>
        <h2>{{ t("visa_au_title") }}</h2>
      </div>
      <div class="visa-grid">
        <div class="visa-card au-visa">
          <div class="visa-card-image">
            <img src="/images/pages/australia-work.jpg" alt="Australia Work">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_sponsor") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_au_482_title") }}</h3>
            <p>{{ t("visa_au_482_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_au_482_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_au_482_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_au_482_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card au-visa">
          <div class="visa-card-image">
            <img src="/images/pages/for-employers.jpg" alt="Australia Short-term">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_au_400_title") }}</h3>
            <p>{{ t("visa_au_400_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_au_400_age") }}</span></span>
              <span><i class="fas fa-tools"></i> <span>{{ t("visa_au_400_skill") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_au_400_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card au-visa">
          <div class="visa-card-image">
            <img src="/images/pages/visa-services.jpg" alt="Australia Working Holiday">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_working_holiday") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_au_417_title") }}</h3>
            <p>{{ t("visa_au_417_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_au_417_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_au_417_edu") }}</span></span>
              <span><i class="fas fa-sync"></i> <span>{{ t("visa_au_417_renew") }}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="country-section" id="canada">
    <div class="container">
      <div class="country-header">
        <div class="country-flag-wrapper"><img src="/images/flags/ca.png" alt="Canada"></div>
        <h2>{{ t("visa_ca_title") }}</h2>
      </div>
      <div class="visa-grid">
        <div class="visa-card ca-visa">
          <div class="visa-card-image">
            <img src="/images/pages/canada-work.jpg" alt="Canada Work">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_sponsor") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_ca_tfwp_title") }}</h3>
            <p>{{ t("visa_ca_tfwp_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_ca_tfwp_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_ca_tfwp_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_ca_tfwp_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card ca-visa">
          <div class="visa-card-image">
            <img src="/images/pages/visa-services.jpg" alt="Canada Working Holiday">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_working_holiday") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_ca_iec_wh_title") }}</h3>
            <p>{{ t("visa_ca_iec_wh_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_ca_iec_wh_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_ca_iec_wh_edu") }}</span></span>
              <span><i class="fas fa-globe"></i> <span>{{ t("visa_ca_iec_wh_travel") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card ca-visa">
          <div class="visa-card-image">
            <img src="/images/pages/usa-work.jpg" alt="Canada Young Professionals">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_ca_iec_yp_title") }}</h3>
            <p>{{ t("visa_ca_iec_yp_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_ca_iec_yp_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_ca_iec_yp_edu") }}</span></span>
              <span><i class="fas fa-star"></i> <span>{{ t("visa_ca_iec_yp_bg") }}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="country-section" id="uk">
    <div class="container">
      <div class="country-header">
        <div class="country-flag-wrapper"><img src="/images/flags/gb.png" alt="UK"></div>
        <h2>{{ t("visa_uk_title") }}</h2>
      </div>
      <div class="visa-grid">
        <div class="visa-card uk-visa">
          <div class="visa-card-image">
            <img src="/images/pages/uk-work.jpg" alt="UK Work">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_uk_sw_title") }}</h3>
            <p>{{ t("visa_uk_sw_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_uk_sw_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_uk_sw_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_uk_sw_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card uk-visa">
          <div class="visa-card-image">
            <img src="/images/pages/work-overseas.jpg" alt="UK Seasonal Work">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_uk_seasonal_title") }}</h3>
            <p>{{ t("visa_uk_seasonal_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_uk_seasonal_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_uk_seasonal_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_uk_seasonal_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card uk-visa">
          <div class="visa-card-image">
            <img src="/images/pages/intern-abroad.jpg" alt="UK Youth Mobility">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_youth") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_uk_yms_title") }}</h3>
            <p>{{ t("visa_uk_yms_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_uk_yms_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_uk_yms_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_uk_yms_lang") }}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="country-section" id="ireland">
    <div class="container">
      <div class="country-header">
        <div class="country-flag-wrapper"><img src="/images/flags/ie.png" alt="Ireland"></div>
        <h2>{{ t("visa_ie_title") }}</h2>
      </div>
      <div class="visa-grid">
        <div class="visa-card ie-visa">
          <div class="visa-card-image">
            <img src="/images/pages/ireland-work.jpg" alt="Ireland Work">
            <div class="visa-card-overlay"></div>
            <span class="visa-tag">{{ t("visa_tag_eu") }}</span>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_ie_general_title") }}</h3>
            <p>{{ t("visa_ie_general_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_ie_general_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_ie_general_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_ie_general_lang") }}</span></span>
            </div>
          </div>
        </div>
        <div class="visa-card ie-visa">
          <div class="visa-card-image">
            <img src="/images/pages/for-employers.jpg" alt="Ireland Short-term">
            <div class="visa-card-overlay"></div>
          </div>
          <div class="visa-card-body">
            <h3>{{ t("visa_ie_short_title") }}</h3>
            <p>{{ t("visa_ie_short_desc") }}</p>
            <div class="visa-meta">
              <span><i class="fas fa-user"></i> <span>{{ t("visa_ie_short_age") }}</span></span>
              <span><i class="fas fa-graduation-cap"></i> <span>{{ t("visa_ie_short_edu") }}</span></span>
              <span><i class="fas fa-language"></i> <span>{{ t("visa_ie_short_lang") }}</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="matching-section" id="matching">
    <div class="container">
      <div class="matching-header">
        <h2>{{ t("visa_matching_title") }}</h2>
        <p>{{ t("visa_matching_subtitle") }}</p>
      </div>
      <div class="matching-cards">
        <div class="matching-card">
          <div class="matching-icon"><i class="fas fa-user-graduate"></i></div>
          <h4>{{ t("visa_matching_student") }}</h4>
          <p>{{ t("visa_matching_student_desc") }}</p>
        </div>
        <div class="matching-card">
          <div class="matching-icon"><i class="fas fa-concierge-bell"></i></div>
          <h4>{{ t("visa_matching_service") }}</h4>
          <p>{{ t("visa_matching_service_desc") }}</p>
        </div>
        <div class="matching-card">
          <div class="matching-icon"><i class="fas fa-user-tie"></i></div>
          <h4>{{ t("visa_matching_tech") }}</h4>
          <p>{{ t("visa_matching_tech_desc") }}</p>
        </div>
        <div class="matching-card">
          <div class="matching-icon"><i class="fas fa-plane"></i></div>
          <h4>{{ t("visa_matching_travel") }}</h4>
          <p>{{ t("visa_matching_travel_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="slogan-section">
    <div class="container">
      <div class="slogan-text">{{ t("visa_slogan") }}</div>
      <div class="slogan-divider"></div>
      <div class="cta-cards">
        <div class="cta-card">
          <h3>{{ t("contact_us") }}</h3>
          <p>{{ t("visa_cta_desc1") }}</p>
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("contact_now") }}</router-link>
        </div>
        <div class="cta-card" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
          <h3>{{ t("call_us") }}</h3>
          <p>{{ t("visa_cta_desc2") }}</p>
          <a href="tel:+86400XXXXXXX" class="btn btn-white btn-lg"><i class="fas fa-phone"></i> 400-XXX-XXXX</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>