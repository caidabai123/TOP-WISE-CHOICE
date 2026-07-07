<template>
  <section class="page-header">
    <div class="container">
      <h1>{{ t("about_page_title") }}</h1>
      <p>{{ t("about_page_subtitle") }}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid-2" style="align-items: center;">
        <div>
          <span class="tag tag-primary" style="margin-bottom: 1rem; display: inline-block;">OUR STORY</span>
          <h2 style="margin-bottom: 1.5rem;">{{ t("about_story_title") }}</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("about_story_p1") }}</p>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("about_story_p2") }}</p>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("about_story_p3") }}</p>
          <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">{{ t("about_story_p4") }}</p>
          <p style="color: var(--color-text-secondary);">{{ t("about_story_p5") }}</p>
        </div>
        <div>
          <img src="/images/team/team-collaboration.jpg" alt="Team collaboration" style="width: 100%; border-radius: var(--radius-2xl); box-shadow: var(--shadow-xl);">
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("about_values_title") }}</h2>
        <p>{{ t("about_values_subtitle") }}</p>
      </div>
      
      <div class="grid grid-4">
        <div class="card" style="text-align: center; padding: 2.5rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-heart" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("about_value1_title") }}</h3>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_value1_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2.5rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-lightbulb" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("about_value2_title") }}</h3>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_value2_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2.5rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-shield-alt" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("about_value3_title") }}</h3>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_value3_desc") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2.5rem 2rem;">
          <div style="width: 80px; height: 80px; margin: 0 auto 1.5rem; background: linear-gradient(135deg, #0D7377, #32E0C4); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-globe" style="font-size: 2rem; color: white;"></i>
          </div>
          <h3 style="margin-bottom: 1rem;">{{ t("about_value4_title") }}</h3>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_value4_desc") }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="card" style="padding: 4rem; background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);">
        <div class="grid grid-4" style="gap: 2rem;">
          <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem;">6+</div>
            <div style="opacity: 0.8;">{{ t("about_stats_years") }}</div>
          </div>
          <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem;">5000+</div>
            <div style="opacity: 0.8;">{{ t("about_stats_placements") }}</div>
          </div>
          <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem;">200+</div>
            <div style="opacity: 0.8;">{{ t("about_stats_partners") }}</div>
          </div>
          <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem;">15+</div>
            <div style="opacity: 0.8;">{{ t("about_stats_countries") }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background-color: var(--color-gray-50);">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("about_team_title") }}</h2>
        <p>{{ t("about_team_subtitle") }}</p>
      </div>
      
      <div class="grid grid-4">
        <div class="card" style="text-align: center; padding: 2rem; overflow: visible;">
          <div style="width: 120px; height: 120px; margin: -60px auto 1rem; background: linear-gradient(135deg, #0D7377, #149A9E); border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-lg);">
            <i class="fas fa-user" style="font-size: 3rem; color: white;"></i>
          </div>
          <h4 style="margin-bottom: 0.5rem;">张明</h4>
          <p style="font-size: 0.875rem; color: var(--color-primary); margin-bottom: 1rem;">{{ t("about_team_role1") }}</p>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_team_bio1") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem; overflow: visible;">
          <div style="width: 120px; height: 120px; margin: -60px auto 1rem; background: linear-gradient(135deg, #32E0C4, #28B8A0); border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-lg);">
            <i class="fas fa-user" style="font-size: 3rem; color: white;"></i>
          </div>
          <h4 style="margin-bottom: 0.5rem;">李婷</h4>
          <p style="font-size: 0.875rem; color: var(--color-primary); margin-bottom: 1rem;">{{ t("about_team_role2") }}</p>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_team_bio2") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem; overflow: visible;">
          <div style="width: 120px; height: 120px; margin: -60px auto 1rem; background: linear-gradient(135deg, #D4A574, #B88B5A); border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-lg);">
            <i class="fas fa-user" style="font-size: 3rem; color: white;"></i>
          </div>
          <h4 style="margin-bottom: 0.5rem;">王强</h4>
          <p style="font-size: 0.875rem; color: var(--color-primary); margin-bottom: 1rem;">{{ t("about_team_role3") }}</p>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_team_bio3") }}</p>
        </div>
        <div class="card" style="text-align: center; padding: 2rem; overflow: visible;">
          <div style="width: 120px; height: 120px; margin: -60px auto 1rem; background: linear-gradient(135deg, #0D7377, #32E0C4); border-radius: 50%; border: 4px solid white; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-lg);">
            <i class="fas fa-user" style="font-size: 3rem; color: white;"></i>
          </div>
          <h4 style="margin-bottom: 0.5rem;">陈雪</h4>
          <p style="font-size: 0.875rem; color: var(--color-primary); margin-bottom: 1rem;">{{ t("about_team_role4") }}</p>
          <p style="font-size: 0.875rem; color: var(--color-text-secondary);">{{ t("about_team_bio4") }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>{{ t("about_partners_title") }}</h2>
        <p>{{ t("about_partners_subtitle") }}</p>
      </div>
      
      <div class="grid grid-6">
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 1</span>
        </div>
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 2</span>
        </div>
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 3</span>
        </div>
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 4</span>
        </div>
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 5</span>
        </div>
        <div class="card" style="display: flex; align-items: center; justify-content: center; padding: 2rem; height: 100px;">
          <span style="font-weight: 600; color: var(--color-text-muted);">Partner 6</span>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <h2>{{ t("about_cta_title") }}</h2>
        <p>{{ t("about_cta_subtitle") }}</p>
        <div class="cta-buttons">
          <router-link to="/contact-us" class="btn btn-white btn-lg">{{ t("contact_us") }}</router-link>
          <router-link to="/destinations" class="btn btn-outline-white btn-lg">{{ t("nav_work") }}</router-link>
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