<template>
  <!-- Hero Section -->
  <section class="hero">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-text">
          <div class="value-prop">
            <span class="value-prop-badge" v-html="t('value_prop_badge')"></span>
          </div>
          
          <h1 v-html="t('hero_title')"></h1>
          <p>{{ t("hero_subtitle") }}</p>
          
          <div class="country-filter">
            <p class="country-filter-label">{{ t("country_filter_label") }}</p>
            <div class="country-filter-tags">
              <a href="/#/destinations#usa" class="country-tag"><img src="/images/flags/us.png" alt="USA"> {{ t("country_us") }}</a>
              <a href="/#/destinations#australia" class="country-tag"><img src="/images/flags/au.png" alt="Australia"> {{ t("country_au") }}</a>
              <a href="/#/destinations#canada" class="country-tag"><img src="/images/flags/ca.png" alt="Canada"> {{ t("country_ca") }}</a>
              <a href="/#/destinations#uk" class="country-tag"><img src="/images/flags/gb.png" alt="UK"> {{ t("country_uk") }}</a>
              <a href="/#/destinations#ireland" class="country-tag"><img src="/images/flags/ie.png" alt="Ireland"> {{ t("country_ie") }}</a>
              <a href="/#/destinations#newzealand" class="country-tag"><img src="/images/flags/nz.png" alt="New Zealand"> {{ t("country_nz") }}</a>
              <a href="/#/destinations#singapore" class="country-tag"><img src="/images/flags/sg.png" alt="Singapore"> {{ t("country_sg") }}</a>
              <a href="/#/destinations#others" class="country-tag more">{{ t("country_more") }} <i class="fas fa-arrow-right"></i></a>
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
            <img src="/images/hero/professional-meeting.jpg" alt="Professional meeting">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quick Services Entry -->
  <section class="quick-services">
    <div class="container">
      <div class="quick-services-grid" v-scroll-animate-stagger="'animate-fade-in-up'">
        <router-link to="/work-overseas" class="quick-service-card">
          <div class="quick-service-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <div class="quick-service-content">
            <h3>{{ t("service_work_title") }}</h3>
          </div>
          <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
        </router-link>
        
        <router-link to="/intern-abroad" class="quick-service-card">
          <div class="quick-service-icon">
            <i class="fas fa-user-graduate"></i>
          </div>
          <div class="quick-service-content">
            <h3>{{ t("service_intern_title") }}</h3>
          </div>
          <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
        </router-link>
        
        <router-link to="/global-programs" class="quick-service-card">
          <div class="quick-service-icon">
            <i class="fas fa-globe-americas"></i>
          </div>
          <div class="quick-service-content">
            <h3>{{ t("service_programs_title") }}</h3>
          </div>
          <div class="quick-service-arrow"><i class="fas fa-arrow-right"></i></div>
        </router-link>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section class="section about" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("about_title") }}</h2>
        <p>{{ t("about_subtitle") }}</p>
      </div>
      <div style="max-width: 900px; margin: 0 auto;">
        <div class="about-content" style="background: white; padding: 48px; border-radius: var(--radius-2xl); box-shadow: var(--shadow-md);">
          <div v-if="locale === 'zh'" style="font-size: 1.125rem; line-height: 1.8; color: var(--color-text-secondary);">
            <p style="margin-bottom: 24px;">领智优选（Top Wise Choice）是一家专注于全球青年跨境服务的国际化企业。总部位于澳大利亚悉尼，海外布局覆盖新西兰奥克兰、英国伦敦三大核心城市，并已设立广州分公司，构建起辐射欧亚与大洋洲的一站式跨境服务网络。</p>
            <p style="margin-bottom: 24px;">公司深耕美国、澳大利亚、加拿大、英国、爱尔兰、新西兰、新加坡等境外主流发达国家就业市场，面向海内外华裔青年提供简历精修、面试辅导、职业发展规划一站式服务，针对性弥补求职者因地域文化差异、行业信息壁垒形成的求职劣势；业务覆盖酒店餐饮、康养护理、高端技能蓝领等海外刚需热门工种，全方位夯实求职者综合应聘竞争力，助力客户自己最终可以顺利斩获合规海外就业岗位。</p>
            <p style="font-weight: 500; border-left: 4px solid var(--color-primary); padding: 20px; border-radius: var(--radius-lg); background: var(--color-primary-50);">自成立以来，我们始终坚守品牌初心：以世界为舞台，以交流为纽带，陪伴逐梦青年前行，让每一份坚持都收获想要的生活。</p>
          </div>
          <div v-else style="font-size: 1.125rem; line-height: 1.8; color: var(--color-text-secondary);">
            <p style="margin-bottom: 24px;">Top Wise Choice is an international enterprise dedicated to global youth cross-border services. Headquartered in Sydney, Australia, our overseas presence covers three core cities: Auckland (New Zealand) and London (UK), with a Guangzhou branch established, building a one-stop cross-border service network across Europe, Asia and Oceania.</p>
            <p style="margin-bottom: 24px;">We specialize in the employment markets of mainstream developed countries including the United States, Australia, Canada, the United Kingdom, Ireland, New Zealand, and Singapore. We provide one-stop services for Chinese youth worldwide including resume refinement, interview coaching, and career development planning, specifically addressing job seekers' disadvantages caused by regional cultural differences and industry information barriers. Our business covers high-demand overseas sectors such as hospitality and catering, healthcare and nursing, and skilled blue-collar trades, comprehensively enhancing job seekers' competitiveness to help them successfully secure compliant overseas employment positions.</p>
            <p style="font-weight: 500; border-left: 4px solid var(--color-primary); padding: 20px; border-radius: var(--radius-lg); background: var(--color-primary-50);">Our brand mission has always been: Take the world as the stage, communication as the link, accompany young dreamers forward, and let every perseverance harvest the life they desire.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section class="section services">
    <div class="container">
      <div class="section-header" v-scroll-animate="'animate-fade-in'">
        <h2>{{ t("services_title") }}</h2>
        <p>{{ t("services_subtitle") }}</p>
      </div>
      
      <div class="services-grid" v-scroll-animate-stagger="'animate-fade-in-up'">
        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <h3>{{ t("service_work_title") }}</h3>
          <p>{{ t("service_work_desc") }}</p>
          <ul class="service-features">
            <li>{{ t("service_work_feature1") }}</li>
            <li>{{ t("service_work_feature2") }}</li>
            <li>{{ t("service_work_feature3") }}</li>
            <li>{{ t("service_work_feature4") }}</li>
          </ul>
          <router-link to="/work-overseas" class="btn btn-secondary">{{ t("service_work_cta") }}</router-link>
        </div>
        
        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-user-graduate"></i>
          </div>
          <h3>{{ t("service_intern_title") }}</h3>
          <p>{{ t("service_intern_desc") }}</p>
          <ul class="service-features">
            <li>{{ t("service_intern_feature1") }}</li>
            <li>{{ t("service_intern_feature2") }}</li>
            <li>{{ t("service_intern_feature3") }}</li>
            <li>{{ t("service_intern_feature4") }}</li>
          </ul>
          <router-link to="/intern-abroad" class="btn btn-secondary">{{ t("service_intern_cta") }}</router-link>
        </div>
        
        <div class="service-card">
          <div class="service-icon">
            <i class="fas fa-globe-americas"></i>
          </div>
          <h3>{{ t("service_programs_title") }}</h3>
          <p>{{ t("service_programs_desc") }}</p>
          <ul class="service-features">
            <li>{{ t("service_programs_feature1") }}</li>
            <li>{{ t("service_programs_feature2") }}</li>
            <li>{{ t("service_programs_feature3") }}</li>
            <li>{{ t("service_programs_feature4") }}</li>
          </ul>
          <router-link to="/global-programs" class="btn btn-secondary">{{ t("service_programs_cta") }}</router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- Success Stories Section -->
  <section class="section success-stories" style="background: linear-gradient(135deg, var(--color-primary-50) 0%, var(--color-secondary-50) 100%);">
    <div class="container">
      <div class="section-header" v-scroll-animate="'animate-fade-in'">
        <h2>{{ t("stories_title") }}</h2>
        <p>{{ t("stories_subtitle") }}</p>
      </div>
      
      <div class="stories-carousel" v-scroll-animate-stagger="'animate-fade-in-up'">
        <div class="story-card">
          <div class="story-quote"><i class="fas fa-quote-left"></i></div>
          <p class="story-text">{{ t("story_text_1") }}</p>
          <div class="story-author">
            <div class="story-avatar">Z</div>
            <div class="story-info">
              <h4>{{ t("story_author_1") }}</h4>
              <p>{{ t("story_visa_1") }}</p>
            </div>
          </div>
        </div>
        
        <div class="story-card">
          <div class="story-quote"><i class="fas fa-quote-left"></i></div>
          <p class="story-text">{{ t("story_text_2") }}</p>
          <div class="story-author">
            <div class="story-avatar">L</div>
            <div class="story-info">
              <h4>{{ t("story_author_2") }}</h4>
              <p>{{ t("story_visa_2") }}</p>
            </div>
          </div>
        </div>
        
        <div class="story-card">
          <div class="story-quote"><i class="fas fa-quote-left"></i></div>
          <p class="story-text">{{ t("story_text_3") }}</p>
          <div class="story-author">
            <div class="story-avatar">W</div>
            <div class="story-info">
              <h4>{{ t("story_author_3") }}</h4>
              <p>{{ t("story_visa_3") }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="stories-cta" style="text-align: center; margin-top: var(--space-8);" v-scroll-animate="'animate-fade-in'">
        <router-link to="/contact-us" class="btn btn-primary btn-lg">
          <i class="fas fa-clipboard-check"></i> {{ t("hero_cta_primary") }}
        </router-link>
      </div>
    </div>
  </section>

  <!-- Process Section -->
  <section class="section process">
    <div class="container">
      <div class="section-header" v-scroll-animate="'animate-fade-in'">
        <h2>{{ t("process_title") }}</h2>
        <p>{{ t("process_subtitle") }}</p>
      </div>
      
      <div class="process-steps" v-scroll-animate-stagger="'animate-fade-in-up'">
        <div class="process-step">
          <div class="step-number">1</div>
          <h4>{{ t("process_step1_title") }}</h4>
          <p>{{ t("process_step1_desc") }}</p>
        </div>
        <div class="process-step">
          <div class="step-number">2</div>
          <h4>{{ t("process_step2_title") }}</h4>
          <p>{{ t("process_step2_desc") }}</p>
        </div>
        <div class="process-step">
          <div class="step-number">3</div>
          <h4>{{ t("process_step3_title") }}</h4>
          <p>{{ t("process_step3_desc") }}</p>
        </div>
        <div class="process-step">
          <div class="step-number">4</div>
          <h4>{{ t("process_step4_title") }}</h4>
          <p>{{ t("process_step4_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content" v-scroll-animate="'animate-fade-in'">
        <h2>{{ t("cta_title") }}</h2>
        <p>{{ t("cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("cta_btn_primary") }}</router-link>
          <router-link to="/about-us" class="btn btn-outline-white btn-lg">{{ t("cta_btn_secondary") }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t, locale } = useI18n()
</script>