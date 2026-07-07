<template>
  <section class="page-header">
    <div class="container">
      <h1>{{ t("work_page_title") }}</h1>
      <p>{{ t("work_page_subtitle") }}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid-2" style="align-items: center;">
        <div>
          <span class="tag tag-primary" style="margin-bottom: 1rem; display: inline-block;">WORK OVERSEAS</span>
          <h2 style="margin-bottom: 1.5rem;">{{ t("work_section_overview") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem; line-height: 1.8;">
            {{ t("work_overview_desc") }}
          </p>
          <div class="feature-list" style="margin-top: 2rem;">
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-handshake"></i></div>
              <div class="feature-content">
                <h4>{{ t("work_feature1_title") }}</h4>
                <p>{{ t("work_feature1_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-passport"></i></div>
              <div class="feature-content">
                <h4>{{ t("work_feature2_title") }}</h4>
                <p>{{ t("work_feature2_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-comments"></i></div>
              <div class="feature-content">
                <h4>{{ t("work_feature3_title") }}</h4>
                <p>{{ t("work_feature3_desc") }}</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon"><i class="fas fa-plane-arrival"></i></div>
              <div class="feature-content">
                <h4>{{ t("work_feature4_title") }}</h4>
                <p>{{ t("work_feature4_desc") }}</p>
              </div>
            </div>
          </div>
        </div>
        <div style="position: relative;">
          <img src="/images/pages/work-overseas.jpg" alt="Professional workplace" style="width: 100%; border-radius: var(--radius-2xl); box-shadow: var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
          <h2>{{ t("work_categories_title") }}</h2>
          <p>{{ t("work_categories_subtitle") }}</p>
        </div>
      
      <div class="grid grid-3">
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-hotel" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("work_hospitality_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("work_hospitality_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-heartbeat" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("work_caregiving_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("work_caregiving_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-tools" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("work_skilled_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("work_skilled_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #FFB5A7, #F89687); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-baby" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("work_nanny_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("work_nanny_desc") }}</p>
        </div>
        
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #A78BFA, #8B5CF6); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-briefcase" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("work_other_title") }}</h3>
          <p style="color: var(--color-text-secondary); font-size: 0.875rem; line-height: 1.6;">{{ t("work_other_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("work_industry_details_title") }}</h2>
        <p>{{ t("work_industry_details_subtitle") }}</p>
      </div>
      
      <div class="card" style="padding: 2.5rem; margin-bottom: 2rem;">
        <div class="flex items-center gap-4 mb-4">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-hotel" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.25rem;">{{ t("work_hospitality_detail_title") }}</h3>
            <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("work_hospitality_detail_subtitle") }}</p>
          </div>
        </div>
        <p style="margin-bottom: 1.5rem; line-height: 1.7;">
          {{ t("work_hospitality_detail_desc") }}
        </p>
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_hospitality_core_positions") }}</h4>
          <div class="flex flex-wrap gap-2">
            <span class="badge">{{ t("work_hospitality_job1") }}</span>
            <span class="badge">{{ t("work_hospitality_job2") }}</span>
            <span class="badge">{{ t("work_hospitality_job3") }}</span>
            <span class="badge">{{ t("work_hospitality_job4") }}</span>
            <span class="badge">{{ t("work_hospitality_job5") }}</span>
            <span class="badge">{{ t("work_hospitality_job6") }}</span>
            <span class="badge">{{ t("work_hospitality_job7") }}</span>
            <span class="badge">{{ t("work_hospitality_job8") }}</span>
            <span class="badge">{{ t("work_hospitality_job9") }}</span>
            <span class="badge">{{ t("work_hospitality_job10") }}</span>
          </div>
        </div>
        <div style="background-color: var(--color-gray-50); padding: 1.5rem; border-radius: var(--radius-lg);">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_hospitality_services") }}</h4>
          <p style="font-size: 0.9rem; line-height: 1.7; color: var(--color-text-secondary);">
            {{ t("work_hospitality_services_desc") }}
          </p>
        </div>
      </div>

      <div class="card" style="padding: 2.5rem; margin-bottom: 2rem;">
        <div class="flex items-center gap-4 mb-4">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-heartbeat" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.25rem;">{{ t("work_care_detail_title") }}</h3>
            <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("work_care_detail_subtitle") }}</p>
          </div>
        </div>
        <p style="margin-bottom: 1.5rem; line-height: 1.7;">
          {{ t("work_care_detail_desc") }}
        </p>
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_care_core_positions") }}</h4>
          <div class="flex flex-wrap gap-2">
            <span class="badge">{{ t("work_care_job1") }}</span>
            <span class="badge">{{ t("work_care_job2") }}</span>
            <span class="badge">{{ t("work_care_job3") }}</span>
            <span class="badge">{{ t("work_care_job4") }}</span>
            <span class="badge">{{ t("work_care_job5") }}</span>
            <span class="badge">{{ t("work_care_job6") }}</span>
            <span class="badge">{{ t("work_care_job7") }}</span>
            <span class="badge">{{ t("work_care_job8") }}</span>
          </div>
        </div>
        <div style="background-color: var(--color-gray-50); padding: 1.5rem; border-radius: var(--radius-lg);">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_care_services") }}</h4>
          <p style="font-size: 0.9rem; line-height: 1.7; color: var(--color-text-secondary);">
            {{ t("work_care_services_desc") }}
          </p>
        </div>
      </div>

      <div class="card" style="padding: 2.5rem; margin-bottom: 2rem;">
        <div class="flex items-center gap-4 mb-4">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-tools" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.25rem;">{{ t("work_trades_detail_title") }}</h3>
            <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("work_trades_detail_subtitle") }}</p>
          </div>
        </div>
        <p style="margin-bottom: 1.5rem; line-height: 1.7;">
          {{ t("work_trades_detail_desc") }}
        </p>
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_trades_core_positions") }}</h4>
          <div class="flex flex-wrap gap-2">
            <span class="badge">{{ t("work_trades_job1") }}</span>
            <span class="badge">{{ t("work_trades_job2") }}</span>
            <span class="badge">{{ t("work_trades_job3") }}</span>
            <span class="badge">{{ t("work_trades_job4") }}</span>
            <span class="badge">{{ t("work_trades_job5") }}</span>
            <span class="badge">{{ t("work_trades_job6") }}</span>
            <span class="badge">{{ t("work_trades_job7") }}</span>
            <span class="badge">{{ t("work_trades_job8") }}</span>
            <span class="badge">{{ t("work_trades_job9") }}</span>
            <span class="badge">{{ t("work_trades_job10") }}</span>
          </div>
        </div>
        <div style="background-color: var(--color-gray-50); padding: 1.5rem; border-radius: var(--radius-lg);">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_trades_services") }}</h4>
          <p style="font-size: 0.9rem; line-height: 1.7; color: var(--color-text-secondary);">
            {{ t("work_trades_services_desc") }}
          </p>
        </div>
      </div>

      <div class="card" style="padding: 2.5rem; margin-bottom: 2rem;">
        <div class="flex items-center gap-4 mb-4">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #FFB5A7, #F89687); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-baby" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.25rem;">{{ t("work_nanny_detail_title") }}</h3>
            <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("work_nanny_detail_subtitle") }}</p>
          </div>
        </div>
        <p style="margin-bottom: 1.5rem; line-height: 1.7;">
          {{ t("work_nanny_detail_desc") }}
        </p>
        <div style="margin-bottom: 1.5rem;">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_nanny_core_positions") }}</h4>
          <div class="flex flex-wrap gap-2">
            <span class="badge">{{ t("work_nanny_job1") }}</span>
            <span class="badge">{{ t("work_nanny_job2") }}</span>
            <span class="badge">{{ t("work_nanny_job3") }}</span>
            <span class="badge">{{ t("work_nanny_job4") }}</span>
            <span class="badge">{{ t("work_nanny_job5") }}</span>
            <span class="badge">{{ t("work_nanny_job6") }}</span>
            <span class="badge">{{ t("work_nanny_job7") }}</span>
            <span class="badge">{{ t("work_nanny_job8") }}</span>
          </div>
        </div>
        <div style="background-color: var(--color-gray-50); padding: 1.5rem; border-radius: var(--radius-lg);">
          <h4 style="font-weight: 600; margin-bottom: 0.75rem;">{{ t("work_nanny_services") }}</h4>
          <p style="font-size: 0.9rem; line-height: 1.7; color: var(--color-text-secondary);">
            {{ t("work_nanny_services_desc") }}
          </p>
        </div>
      </div>

      <div class="card" style="padding: 2.5rem;">
        <div class="flex items-center gap-4 mb-4">
          <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #A78BFA, #8B5CF6); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-briefcase" style="font-size: 1.5rem; color: white;"></i>
          </div>
          <div>
            <h3 style="margin-bottom: 0.25rem;">{{ t("work_other_detail_title") }}</h3>
            <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("work_other_detail_subtitle") }}</p>
          </div>
        </div>
        <p style="line-height: 1.7;">
          {{ t("work_other_detail_desc") }}
        </p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("work_featured_jobs") }}</h2>
        <p>{{ t("work_jobs_subtitle") }}</p>
      </div>
      
      <div class="listing-grid">
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: Singapore</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job1_title") }}</h3>
            <p>{{ t("work_job1_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: SGD 4,500-6,000</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: Australia</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job2_title") }}</h3>
            <p>{{ t("work_job2_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: AUD 70,000-85,000</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: Japan</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job3_title") }}</h3>
            <p>{{ t("work_job3_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: JPY 230,000-280,000</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: New Zealand</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job4_title") }}</h3>
            <p>{{ t("work_job4_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: NZD 65,000-75,000</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: Canada</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job5_title") }}</h3>
            <p>{{ t("work_job5_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: CAD 55,000-68,000</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
        
        <div class="listing-card">
          <div class="listing-image" style="background-image: url('https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=200&fit=crop');"></div>
          <div class="listing-content">
            <div class="listing-meta">
              <span class="listing-location"><i class="fas fa-map-marker-alt"></i> {{ t("work_location") }}: Germany</span>
              <span class="listing-type"><i class="fas fa-clock"></i> {{ t("work_fulltime") }}</span>
            </div>
            <h3>{{ t("work_job6_title") }}</h3>
            <p>{{ t("work_job6_desc") }}</p>
            <div class="listing-footer">
              <span class="listing-salary">{{ t("work_salary") }}: €2,800-3,500</span>
              <router-link to="/contact-us" class="btn btn-primary btn-sm">{{ t("work_apply") }}</router-link>
            </div>
          </div>
        </div>
      </div>
      
      <div style="text-align: center; margin-top: 3rem;">
        <router-link to="/contact-us" class="btn btn-secondary btn-lg">{{ t("view_all") }}</router-link>
      </div>
    </div>
  </section>

  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("work_destinations") }}</h2>
        <p>{{ t("work_destinations_subtitle") }}</p>
      </div>
      
      <div class="grid grid-4">
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇸🇬</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_singapore") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_singapore_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇦🇺</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_australia") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_australia_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇨🇦</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_canada") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_canada_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇯🇵</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_japan") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_japan_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇳🇿</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_nz") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_nz_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇩🇪</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_germany") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_germany_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇬🇧</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_uk") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_uk_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem;">
          <span style="font-size: 3rem;">🇦🇪</span>
          <h4 style="margin-top: 1rem;">{{ t("dest_uae") }}</h4>
          <p style="font-size: 0.875rem; color: var(--color-text-muted);">{{ t("dest_uae_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("work_cta_title") }}</h2>
        <p>{{ t("work_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("work_cta_btn1") }}</router-link>
          <a href="tel:+86400XXXXXXX" class="btn btn-outline-white btn-lg"><i class="fas fa-phone"></i> {{ t("work_cta_btn2") }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t, locale } = useI18n()

const setLocale = (value) => {
  locale.value = value
  if (typeof window !== "undefined") {
    window.localStorage.setItem("language", value)
    document.documentElement.lang = value === "zh" ? "zh-CN" : "en"
  }
}
</script>