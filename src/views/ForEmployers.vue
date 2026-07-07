<template>
  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <h1>{{ t("employers_page_title") }}</h1>
      <p>{{ t("employers_page_subtitle") }}</p>
    </div>
  </section>

  <!-- Value Proposition -->
  <section class="section">
    <div class="container">
      <div class="grid grid-2" style="align-items: center;">
        <div>
          <span class="tag tag-primary" style="margin-bottom: 1rem; display: inline-block;">FOR EMPLOYERS</span>
          <h2 style="margin-bottom: 1.5rem;">{{ t("employers_overview_title") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">{{ t("employers_overview_desc") }}</p>
          <div style="display: flex; gap: 2rem; margin-top: 2rem;">
            <div style="text-align: center;">
              <div style="font-size: 2.5rem; font-weight: 700; color: var(--color-primary);">5000+</div>
              <div style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("employers_talent_pool") }}</div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 2.5rem; font-weight: 700; color: var(--color-primary);">200+</div>
              <div style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("employers_partners") }}</div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 2.5rem; font-weight: 700; color: var(--color-primary);">90%</div>
              <div style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("employers_match_rate") }}</div>
            </div>
          </div>
        </div>
        <div>
          <img src="/images/pages/for-employers.jpg" alt="Business team" style="width: 100%; border-radius: var(--radius-2xl); box-shadow: var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("employers_services_title") }}</h2>
        <p>{{ t("employers_services_subtitle") }}</p>
      </div>
      
      <div class="grid grid-3" style="gap: var(--space-6);">
        <!-- Service 1: Career Coaching -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #0D7377, #32E0C4); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-file-text"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service1_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service1_desc") }}</p>
        </div>
        
        <!-- Service 2: Australia Direct Recruitment -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #2563EB, #60A5FA); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-building"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service2_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service2_desc") }}</p>
        </div>
        
        <!-- Service 3: Visa Planning -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #D4A574, #E4C090); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-passport"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service3_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service3_desc") }}</p>
        </div>
        
        <!-- Service 4: Arrival & Accommodation Support -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #8B5CF6, #A78BFA); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-home"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service4_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service4_desc") }}</p>
        </div>
        
        <!-- Service 5: Full-cycle Career Planning -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #EC4899, #F472B6); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-chart-line"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service5_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service5_desc") }}</p>
        </div>
        
        <!-- Service 6: Dependent & School Application Service -->
        <div class="card" style="padding: var(--space-6);">
          <div style="width: 56px; height: 56px; margin-bottom: var(--space-4); background: linear-gradient(135deg, #10B981, #34D399); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center; font-size: var(--text-xl); color: white;">
            <i class="fas fa-users"></i>
          </div>
          <h3 style="font-size: var(--text-lg); font-weight: var(--font-semibold); margin-bottom: var(--space-1);">{{ t("employers_service6_title") }}</h3>
          <p style="font-size: var(--text-sm); line-height: 1.7; color: var(--color-text-secondary);">{{ t("employers_service6_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose Us -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("employers_why_title") }}</h2>
        <p>{{ t("employers_why_subtitle") }}</p>
      </div>
      
      <div class="grid grid-4">
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-users" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("employers_why1_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("employers_why1_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-filter" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("employers_why2_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("employers_why2_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-bolt" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("employers_why3_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("employers_why3_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-shield-alt" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("employers_why4_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("employers_why4_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Industries -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("employers_industries_title") }}</h2>
        <p>{{ t("employers_industries_subtitle") }}</p>
      </div>
      
      <div class="grid grid-3">
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-hotel" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("employers_industry1_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("employers_industry1_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-heartbeat" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("employers_industry2_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("employers_industry2_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-tools" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("employers_industry3_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("employers_industry3_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #FFB5A7, #F89687); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-baby" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("employers_industry4_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("employers_industry4_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #A78BFA, #8B5CF6); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-briefcase" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("employers_industry5_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("employers_industry5_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("employers_cta_title") }}</h2>
        <p>{{ t("employers_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("employers_btn1") }}</router-link>
          <router-link to="/contact-us" class="btn btn-outline-white btn-lg">{{ t("employers_btn2") }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>