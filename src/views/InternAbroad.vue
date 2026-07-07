<template>
  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <h1>{{ t("intern_page_title") }}</h1>
      <p>{{ t("intern_page_subtitle") }}</p>
    </div>
  </section>

  <!-- Service Overview -->
  <section class="section">
    <div class="container">
      <div class="grid grid-2" style="align-items: center;">
        <div>
          <span class="tag tag-primary" style="margin-bottom: 1rem; display: inline-block;">INTERN ABROAD</span>
          <h2 style="margin-bottom: 1.5rem;">{{ t("intern_section_overview") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">{{ t("intern_overview_desc") }}</p>
          <div class="feature-list" style="margin-top: 2rem;">
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-building"></i></div>
              <div class="feature-content">
                <h4>{{ t("intern_feature1_title") }}</h4>
                <p>{{ t("intern_feature1_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-graduation-cap"></i></div>
              <div class="feature-content">
                <h4>{{ t("intern_feature2_title") }}</h4>
                <p>{{ t("intern_feature2_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-home"></i></div>
              <div class="feature-content">
                <h4>{{ t("intern_feature3_title") }}</h4>
                <p>{{ t("intern_feature3_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-certificate"></i></div>
              <div class="feature-content">
                <h4>{{ t("intern_feature4_title") }}</h4>
                <p>{{ t("intern_feature4_desc") }}</p>
              </div>
            </div>
          </div>
        </div>
        <div style="position: relative;">
          <img src="/images/pages/intern-abroad.jpg" alt="Interns collaborating" style="width: 100%; border-radius: var(--radius-2xl); box-shadow: var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>

  <!-- Internship Fields -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("intern_fields_title") }}</h2>
        <p>{{ t("intern_fields_subtitle") }}</p>
      </div>
      
      <div class="grid grid-3">
        <div class="card" style="padding: 2.5rem;">
          <div style="width: 64px; height: 64px; margin-bottom: 1.5rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-laptop-code" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("intern_it_title") }}</h3>
          <ul style="list-style: none; color: var(--color-text-secondary); font-size: 0.875rem;">
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_it_skill1") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_it_skill2") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_it_skill3") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_it_skill4") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_it_skill5") }}</li>
          </ul>
        </div>
        
        <div class="card" style="padding: 2.5rem;">
          <div style="width: 64px; height: 64px; margin-bottom: 1.5rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-chart-line" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("intern_business_title") }}</h3>
          <ul style="list-style: none; color: var(--color-text-secondary); font-size: 0.875rem;">
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_business_skill1") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_business_skill2") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_business_skill3") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_business_skill4") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_business_skill5") }}</li>
          </ul>
        </div>
        
        <div class="card" style="padding: 2.5rem;">
          <div style="width: 64px; height: 64px; margin-bottom: 1.5rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-bullhorn" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("intern_media_title") }}</h3>
          <ul style="list-style: none; color: var(--color-text-secondary); font-size: 0.875rem;">
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_media_skill1") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_media_skill2") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_media_skill3") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_media_skill4") }}</li>
            <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i>{{ t("intern_media_skill5") }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Programs -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("intern_programs_title") }}</h2>
        <p>{{ t("intern_programs_subtitle") }}</p>
      </div>
      
      <div class="listing-grid">
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> US · San Francisco</span>
              <span class="listing-type"><i class="fas fa-clock"></i> 3 months</span>
            </div>
            <h3>{{ t("intern_job1_title") }}</h3>
            <p>{{ t("intern_job1_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_paid") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> UK · London</span>
              <span class="listing-type"><i class="fas fa-clock"></i> 6 months</span>
            </div>
            <h3>{{ t("intern_job2_title") }}</h3>
            <p>{{ t("intern_job2_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_paid") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> Singapore</span>
              <span class="listing-type"><i class="fas fa-clock"></i> 2 months</span>
            </div>
            <h3>{{ t("intern_job3_title") }}</h3>
            <p>{{ t("intern_job3_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_paid") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Program Benefits -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("intern_benefits_title") }}</h2>
        <p>{{ t("intern_benefits_subtitle") }}</p>
      </div>
      
      <div class="grid grid-4">
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-globe-americas" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("intern_benefit1_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("intern_benefit1_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-user-tie" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("intern_benefit2_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("intern_benefit2_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-shield-alt" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("intern_benefit3_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("intern_benefit3_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <i class="fas fa-network-wired" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
          <h4>{{ t("intern_benefit4_title") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("intern_benefit4_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("intern_cta_title") }}</h2>
        <p>{{ t("intern_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("cta_btn_primary") }}</router-link>
          <router-link to="/contact-us" class="btn btn-outline-white btn-lg">{{ t("cta_btn_secondary") }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>

