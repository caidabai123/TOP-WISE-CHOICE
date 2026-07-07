<template>
  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <div class="page-header-content">
        <div class="page-icon">
          <i class="fas fa-map-marked-alt"></i>
        </div>
        <h1>{{ t('destinations_title') }}</h1>
        <p>{{ t('destinations_subtitle') }}</p>
      </div>
    </div>
  </section>

  <!-- Destinations Grid -->
  <section class="section destinations-section">
    <div class="container">
      <div class="destinations-grid">
      <!-- USA -->
      <div class="destination-card" id="usa">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/us.png" :alt="t('dest_country_usa') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_usa') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>H-2B Visa</strong> - {{ t('dest_usa_h2b') }}</li>
              <li><strong>J-1 Visa</strong> - {{ t('dest_usa_j1') }}</li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <div class="wh-note">
              <i class="fas fa-info-circle"></i>
              <p>{{ t('dest_usa_wh_note') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Australia -->
      <div class="destination-card" id="australia">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/au.png" :alt="t('dest_country_au') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_au') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>482 Visa (TSS)</strong> - {{ t('dest_au_482') }}</li>
              <li><strong>400 Visa</strong> - {{ t('dest_au_400') }}</li>
              <li><strong>407 Visa</strong> - {{ t('dest_au_407') }}</li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>417 Visa</strong> - {{ t('dest_au_417') }}</li>
              <li><strong>462 Visa</strong> - {{ t('dest_au_462') }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Canada -->
      <div class="destination-card" id="canada">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/ca.png" :alt="t('dest_country_ca') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_ca') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>TFWP</strong> - {{ t('dest_ca_tfwp') }}</li>
              <li><strong>IEC</strong> - {{ t('dest_ca_iec') }}</li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>IEC Working Holiday</strong> - {{ t('dest_ca_iec_wh') }}</li>
              <li><strong>Young Professionals</strong> - {{ t('dest_ca_young_prof') }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- UK -->
      <div class="destination-card" id="uk">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/gb.png" :alt="t('dest_country_uk') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_uk') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_uk_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>Skilled Worker (短期)</strong> - <span>{{ t('dest_uk_skilled') }}</span></li>
              <li><strong>Seasonal Worker</strong> - <span>{{ t('dest_uk_seasonal') }}</span></li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>Youth Mobility Scheme (YMS)</strong> - <span>{{ t('dest_uk_yms') }}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Ireland -->
      <div class="destination-card" id="ireland">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/ie.png" :alt="t('dest_country_ie') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_ie') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>General Employment Permit</strong> - {{ t('dest_ie_general') }}</li>
              <li><strong>Seasonal Employment Permit</strong> - {{ t('dest_ie_seasonal') }}</li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>Working Holiday Authorisation (WHA)</strong> - {{ t('dest_ie_wha') }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- New Zealand -->
      <div class="destination-card" id="newzealand">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/nz.png" :alt="t('dest_country_nz') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_nz') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_nz_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>AEWV</strong> - <span>{{ t('dest_nz_eswv') }}</span></li>
              <li><strong>Post-study Work Visa</strong> - <span>{{ t('dest_nz_spwv') }}</span></li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>Working Holiday Visa (WHV)</strong> - <span>{{ t('dest_nz_whv') }}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Singapore -->
      <div class="destination-card" id="singapore">
        <div class="destination-header">
          <div class="destination-flag">
            <img src="/images/flags/sg.png" :alt="t('dest_country_sg') + ' flag'" class="flag-img">
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_sg') }}</h2>
          </div>
        </div>
        <div class="destination-content">
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-briefcase"></i>
              <h3>{{ t('dest_work_visa') }}</h3>
            </div>
            <ul class="visa-list">
              <li><strong>Work Permit</strong> - {{ t('dest_sg_work_permit') }}</li>
              <li><strong>Training Employment Pass</strong> - {{ t('dest_sg_training_ep') }}</li>
            </ul>
          </div>
          <div class="visa-type">
            <div class="visa-type-header">
              <i class="fas fa-plane"></i>
              <h3>{{ t('dest_wh_visa') }}</h3>
            </div>
            <div class="wh-note">
              <i class="fas fa-info-circle"></i>
              <p>{{ t('dest_sg_wh_note') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Other Destinations -->
      <div class="destination-card other-destinations" id="others">
        <div class="destination-header">
          <div class="destination-flag global-flag">
            <img src="/images/flags/eu.png" :alt="t('dest_country_other') + ' flag'" class="flag-img">
            <i class="fas fa-globe globe-overlay"></i>
          </div>
          <div class="destination-title">
            <h2>{{ t('dest_country_other') }}</h2>
            <span class="destination-tag more">{{ t('dest_other_more') }}</span>
          </div>
        </div>
        <div class="destination-content">
          <div class="other-destinations-grid">
            <div class="other-destination-item">
              <div class="other-destination-icon">
                <i class="fas fa-landmark"></i>
              </div>
              <h4>{{ t('dest_other_europe') }}</h4>
              <p>{{ t('dest_other_europe_desc') }}</p>
            </div>
            <div class="other-destination-item">
              <div class="other-destination-icon">
                <i class="fas fa-torii-gate"></i>
              </div>
              <h4>{{ t('dest_other_asia') }}</h4>
              <p>{{ t('dest_other_asia_desc') }}</p>
            </div>
            <div class="other-destination-item">
              <div class="other-destination-icon">
                <i class="fas fa-suitcase-rolling"></i>
              </div>
              <h4>{{ t('dest_other_global') }}</h4>
              <p>{{ t('dest_other_global_desc') }}</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t('destinations_cta_title') }}</h2>
        <p>{{ t('destinations_cta_subtitle') }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t('cta_btn_primary') }}</router-link>
          <router-link to="/visa-services" class="btn btn-outline-white btn-lg">{{ t('cta_btn_secondary') }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

