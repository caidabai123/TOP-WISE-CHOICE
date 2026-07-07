<template>
  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <h1>{{ t("programs_page_title") }}</h1>
      <p>{{ t("programs_page_subtitle") }}</p>
    </div>
  </section>

  <!-- Program Types -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("programs_types_title") }}</h2>
        <p>{{ t("programs_types_subtitle") }}</p>
      </div>
      
      <div class="grid grid-2">
        <div class="card" style="display: flex; gap: 2rem; padding: 2rem; align-items: flex-start;">
          <div style="width: 80px; height: 80px; flex-shrink: 0; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-hands-helping" style="font-size: 2rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.75rem;">{{ t("programs_volunteer_title") }}</h3>
            <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("programs_volunteer_desc") }}</p>
            <ul style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary);">
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_volunteer_item1") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_volunteer_item2") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_volunteer_item3") }}</span></li>
            </ul>
          </div>
        </div>
        
        <div class="card" style="display: flex; gap: 2rem; padding: 2rem; align-items: flex-start;">
          <div style="width: 80px; height: 80px; flex-shrink: 0; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-microscope" style="font-size: 2rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.75rem;">{{ t("programs_research_title") }}</h3>
            <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("programs_research_desc") }}</p>
            <ul style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary);">
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_research_item1") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_research_item2") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_research_item3") }}</span></li>
            </ul>
          </div>
        </div>
        
        <div class="card" style="display: flex; gap: 2rem; padding: 2rem; align-items: flex-start;">
          <div style="width: 80px; height: 80px; flex-shrink: 0; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-plane" style="font-size: 2rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.75rem;">{{ t("programs_gapyear_title") }}</h3>
            <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("programs_gapyear_desc") }}</p>
            <ul style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary);">
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_gapyear_item1") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_gapyear_item2") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_gapyear_item3") }}</span></li>
            </ul>
          </div>
        </div>
        
        <div class="card" style="display: flex; gap: 2rem; padding: 2rem; align-items: flex-start;">
          <div style="width: 80px; height: 80px; flex-shrink: 0; background: linear-gradient(135deg, #0D7377, #32E0C4); border-radius: var(--radius-xl); display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-users" style="font-size: 2rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.75rem;">{{ t("programs_short_title") }}</h3>
            <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("programs_short_desc") }}</p>
            <ul style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary);">
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_short_item1") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_short_item2") }}</span></li>
              <li style="padding: 0.25rem 0;"><i class="fas fa-check" style="color: var(--color-secondary); margin-right: 0.5rem;"></i><span>{{ t("programs_short_item3") }}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Programs -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("programs_featured_title") }}</h2>
        <p>{{ t("programs_featured_subtitle") }}</p>
      </div>
      
      <div class="listing-grid">
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1549366021-9f761d450615?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("programs_featured1_location") }}</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("programs_featured1_duration") }}</span>
            </div>
            <h3>{{ t("programs_featured1_title") }}</h3>
            <p>{{ t("programs_featured1_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_with_accommodation") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("programs_featured2_location") }}</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("programs_featured2_duration") }}</span>
            </div>
            <h3>{{ t("programs_featured2_title") }}</h3>
            <p>{{ t("programs_featured2_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_with_accommodation") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("programs_featured3_location") }}</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("programs_featured3_duration") }}</span>
            </div>
            <h3>{{ t("programs_featured3_title") }}</h3>
            <p>{{ t("programs_featured3_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("intern_free_accommodation") }}</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("intern_details") }}</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Program Benefits -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("programs_benefits_title") }}</h2>
        <p>{{ t("programs_benefits_subtitle") }}</p>
      </div>
      
      <div class="grid grid-3">
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <i class="fas fa-globe" style="font-size: 3rem; color: var(--color-primary); margin-bottom: 1.5rem;"></i>
          <h3 style="margin-bottom: 1rem;">{{ t("programs_benefit1_title") }}</h3>
          <p style="color: var(--color-text-secondary);">{{ t("programs_benefit1_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <i class="fas fa-user-graduate" style="font-size: 3rem; color: var(--color-primary); margin-bottom: 1.5rem;"></i>
          <h3 style="margin-bottom: 1rem;">{{ t("programs_benefit2_title") }}</h3>
          <p style="color: var(--color-text-secondary);">{{ t("programs_benefit2_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <i class="fas fa-briefcase" style="font-size: 3rem; color: var(--color-primary); margin-bottom: 1.5rem;"></i>
          <h3 style="margin-bottom: 1rem;">{{ t("programs_benefit3_title") }}</h3>
          <p style="color: var(--color-text-secondary);">{{ t("programs_benefit3_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("programs_cta_title") }}</h2>
        <p>{{ t("programs_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("cta_btn_primary") }}</router-link>
          <router-link to="/contact-us" class="btn btn-outline-white btn-lg">{{ t("programs_btn_download") }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>