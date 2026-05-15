<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
Welcome to UMWAMINIYO Pacifique University 
Excellence in Education
        <div class="hero-buttons">
          <a href="/admissions" class="btn btn-accent">Apply Now</a>
          <a href="/programs" class="btn">Explore Programs</a>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features container" style="padding: 4rem 0;">
Why Choose Us?
      <div class="features-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
        <div class="card">
          <h3>Pacifique academic</h3>
Top faculty.
        </div>
        <div class="card">
          <h3>pacifique Campus</h3>
Modern campus.
        </div>
        <div class="card">
          <h3>Global Partnerships</h3>
Global links.
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats hero" style="padding: 2rem 0;">
      <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); text-align: center; gap: 2rem;">
        <div>
          <h2 style="font-size: 3rem; color: var(--uk-accent);">10,000+</h2>
          <p>Students</p>
        </div>
        <div>
          <h2 style="font-size: 3rem; color: var(--uk-accent);">50+</h2>
          <p>Programs</p>
        </div>
        <div>
          <h2 style="font-size: 3rem; color: var(--uk-accent);">200+</h2>
          <p>Faculty</p>
        </div>
        <div>
          <h2 style="font-size: 3rem; color: var(--uk-accent);">95%</h2>
          <p>Employability</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta container" style="padding: 4rem 0; text-align: center; background: var(--color-background-mute);">
      <h2>Ready to Start Your Journey?</h2>
      <p>Join thousands of students transforming their future at UK.</p>
      <a href="/admissions" class="btn">Get Started</a>
    </section>
  </div>
</template>

<script setup>
// Optional: Add page logic here
</script>

<style scoped>
.home {
  min-height: calc(100vh - 200px);
}

.hero h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.section-title {
  font-size: 2.5rem;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
}
</style>
