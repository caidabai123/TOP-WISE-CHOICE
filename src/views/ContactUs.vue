<template>
  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <h1>{{ t("contact_page_title") }}</h1>
      <p>{{ t("contact_page_subtitle") }}</p>
    </div>
  </section>

  <!-- Contact Info Cards -->
  <section class="section">
    <div class="container">
      <div class="grid grid-3" style="margin-bottom: 4rem;">
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-phone-alt" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("contact_phone_title") }}</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("contact_phone_hours") }}</p>
          <a href="tel:+61282110688" style="font-size: 1.25rem; font-weight: 600; color: var(--color-primary);">+61 2 8211 0688</a>
        </div>
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-envelope" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("contact_email_title") }}</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("contact_email_response") }}</p>
          <a href="mailto:contact@datangcapital.com.au" style="font-size: 1.25rem; font-weight: 600; color: var(--color-primary);">contact@datangcapital.com.au</a>
        </div>
        <div class="card" style="text-align: center; padding: 3rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fab fa-weixin" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("contact_wechat_title") }}</h3>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("contact_wechat_scan") }}</p>
          <span style="font-size: 1rem; color: var(--color-primary);">AusHarvey</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Form Section -->
  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="grid grid-2" style="gap: 4rem;">
        <div>
          <h2 style="margin-bottom: 1rem;">{{ t("contact_form_title") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">{{ t("contact_form_subtitle") }}</p>
          
          <form class="contact-form" style="max-width: 100%; box-shadow: var(--shadow-lg);" action="https://formsubmit.co/contact@datangcapital.com.au" method="POST">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">{{ t("contact_form_name") }}</label>
                <input type="text" class="form-input" name="name" :placeholder="t('contact_form_name_placeholder')" required>
              </div>
              <div class="form-group">
                <label class="form-label">{{ t("contact_form_phone") }}</label>
                <input type="tel" class="form-input" name="phone" :placeholder="t('contact_form_phone_placeholder')" required>
              </div>
            </div>
            
            <div class="form-group">
              <label class="form-label">{{ t("contact_form_email") }}</label>
              <input type="email" class="form-input" name="email" :placeholder="t('contact_form_email_placeholder')">
            </div>
            
            <div class="form-group">
              <label class="form-label">{{ t("contact_form_interest") }}</label>
              <select class="form-select" name="interest" required>
                <option value="">{{ t("contact_form_select") }}</option>
                <option value="work">{{ t("contact_option_work") }}</option>
                <option value="intern">{{ t("contact_option_intern") }}</option>
                <option value="program">{{ t("contact_option_program") }}</option>
                <option value="visa">{{ t("contact_option_visa") }}</option>
                <option value="employer">{{ t("contact_option_employer") }}</option>
                <option value="other">{{ t("contact_option_other") }}</option>
              </select>
            </div>
            
            <div class="form-group">
              <label class="form-label">{{ t("contact_form_destination") }}</label>
              <input type="text" class="form-input" name="destination" :placeholder="t('contact_form_destination_placeholder')">
            </div>
            
            <div class="form-group">
              <label class="form-label">{{ t("contact_form_message") }}</label>
              <textarea class="form-textarea" name="message" rows="5" :placeholder="t('contact_form_message_placeholder')"></textarea>
            </div>
            
            <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">{{ t("contact_form_submit") }}</button>
            
            <div id="form-success" style="display: none; margin-top: 1rem; padding: 1rem; background: var(--color-success-50); border-radius: var(--radius-md); text-align: center;">
              <i class="fas fa-check-circle" style="color: var(--color-success); margin-right: 0.5rem;"></i>
              <span>{{ t("contact_form_success") }}</span>
            </div>
            
            <p style="font-size: 0.75rem; color: var(--color-text-muted); margin-top: 1rem; text-align: center;">{{ t("contact_form_agreement") }}</p>
          </form>
        </div>
        
        <div>
          <h2 style="margin-bottom: 1rem;">{{ t("contact_office_title") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">{{ t("contact_office_subtitle") }}</p>
          
          <div class="card" style="padding: 2rem; margin-bottom: 2rem;">
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
              <div style="width: 50px; height: 50px; background: var(--color-primary-50); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fas fa-map-marker-alt" style="color: var(--color-primary);"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.5rem;">{{ t("contact_office_address") }}</h4>
                <p style="color: var(--color-text-secondary); font-size: 0.875rem;">{{ t("contact_office_address_detail") }}</p>
              </div>
            </div>
            
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
              <div style="width: 50px; height: 50px; background: var(--color-primary-50); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fas fa-clock" style="color: var(--color-primary);"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.5rem;">{{ t("contact_office_hours") }}</h4>
                <p style="color: var(--color-text-secondary); font-size: 0.875rem;">{{ t("contact_office_hours_detail") }}</p>
              </div>
            </div>
            
            <div style="display: flex; gap: 1rem;">
              <div style="width: 50px; height: 50px; background: var(--color-primary-50); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fas fa-subway" style="color: var(--color-primary);"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.5rem;">{{ t("contact_office_transport") }}</h4>
                <p style="color: var(--color-text-secondary); font-size: 0.875rem;">{{ t("contact_office_transport_detail") }}</p>
              </div>
            </div>
          </div>
          
          <div class="card" style="height: 250px; overflow: hidden; border-radius: 12px;">
            <img 
              src="/images/maps/guangzhou-map.png" 
              alt="广州环球都会大厦位置地图" 
              style="width: 100%; height: 100%; object-fit: cover;"
            >
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("contact_faq_title") }}</h2>
        <p>{{ t("contact_faq_subtitle") }}</p>
      </div>
      
      <div style="max-width: 800px; margin: 0 auto;">
        <div class="card" style="margin-bottom: 1rem;">
          <div style="padding: 1.5rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
            <h4 style="margin: 0; font-size: 1rem;">{{ t("contact_faq1_q") }}</h4>
            <i class="fas fa-chevron-down" style="color: var(--color-text-muted);"></i>
          </div>
          <div style="padding: 0 1.5rem 1.5rem; color: var(--color-text-secondary);">{{ t("contact_faq1_a") }}</div>
        </div>
        
        <div class="card" style="margin-bottom: 1rem;">
          <div style="padding: 1.5rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
            <h4 style="margin: 0; font-size: 1rem;">{{ t("contact_faq2_q") }}</h4>
            <i class="fas fa-chevron-down" style="color: var(--color-text-muted);"></i>
          </div>
          <div style="padding: 0 1.5rem 1.5rem; color: var(--color-text-secondary);">{{ t("contact_faq2_a") }}</div>
        </div>
        
        <div class="card" style="margin-bottom: 1rem;">
          <div style="padding: 1.5rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
            <h4 style="margin: 0; font-size: 1rem;">{{ t("contact_faq3_q") }}</h4>
            <i class="fas fa-chevron-down" style="color: var(--color-text-muted);"></i>
          </div>
          <div style="padding: 0 1.5rem 1.5rem; color: var(--color-text-secondary);">{{ t("contact_faq3_a") }}</div>
        </div>
        
        <div class="card" style="margin-bottom: 1rem;">
          <div style="padding: 1.5rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
            <h4 style="margin: 0; font-size: 1rem;">{{ t("contact_faq4_q") }}</h4>
            <i class="fas fa-chevron-down" style="color: var(--color-text-muted);"></i>
          </div>
          <div style="padding: 0 1.5rem 1.5rem; color: var(--color-text-secondary);">{{ t("contact_faq4_a") }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("contact_cta_title") }}</h2>
        <p>{{ t("contact_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <a href="tel:+86400XXXXXXX" class="btn btn-white btn-lg"><i class="fas fa-phone"></i> <span>{{ t("contact_btn_call") }}</span></a>
          <a href="#" class="btn btn-outline-white btn-lg"><i class="fab fa-weixin"></i> <span>{{ t("contact_btn_wechat") }}</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n"

const { t } = useI18n()
</script>
