<template>
  <div class="about container" style="padding: 4rem 0;">
    <!-- Mission Vision -->
    <section class="mission-vision" style="text-align: center; margin-bottom: 4rem;">
      <h1>About University of Kigali</h1>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; max-width: 800px; margin: 2rem auto;">
        <div class="card">
          <h2 style="color: var(--uk-primary);">Our Mission</h2>
          <p>To provide quality higher education, foster research and innovation, and contribute to Rwanda's development through skilled human capital.</p>
        </div>
        <div class="card">
          <h2 style="color: var(--uk-primary);">Our Vision</h2>
          <p>To be a leading university in Africa, recognized for academic excellence, research impact, and community service.</p>
        </div>
      </div>
    </section>

    <!-- History -->
    <section class="history" style="margin-bottom: 4rem;">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 2rem;">Our History</h2>
      <div class="card" style="max-width: 800px; margin: 0 auto;">
        <p>Founded in 2012, the University of Kigali has grown from a vision to transform higher education in Rwanda into a vibrant institution serving thousands of students. Located in the heart of Kigali, UK offers diverse programs across multiple faculties.</p>
      </div>
    </section>

    <!-- Leadership -->
    <section class="leadership" style="margin-bottom: 4rem;">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 3rem;">Leadership</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
        <div class="card">
          <h3>Vice Chancellor</h3>
          <p>Prof. John Doe leads UK with vision and dedication to excellence.</p>
        </div>
        <div class="card">
          <h3>Academic Dean</h3>
          <p>Dr. Jane Smith oversees academic programs and quality assurance.</p>
        </div>
        <div class="card">
          <h3>Research Director</h3>
          <p>Prof. Research Lead drives innovation and partnerships.</p>
        </div>
      </div>
    </section>

    <!-- Campus Life -->
    <section class="campus">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 2rem;">Campus & Facilities</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
        <div class="card">
          <h3>Modern Libraries</h3>
          <p>State-of-the-art digital and physical libraries with 100k+ resources.</p>
        </div>
        <div class="card">
          <h3>Labs & Workshops</h3>
          <p>Cutting-edge laboratories for science, engineering, and research.</p>
        </div>
        <div class="card">
          <h3>Sports Complex</h3>
          <p>Full facilities for football, basketball, athletics, and more.</p>
        </div>
        <div class="card">
          <h3>Student Housing</h3>
          <p>Comfortable on-campus accommodation for 2,000+ students.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Add reactive data if needed
</script>

<style scoped>
.about h1 {
  font-size: 3rem;
  color: var(--uk-primary);
  margin-bottom: 2rem;
}

.card h2, .card h3 {
  margin-bottom: 1rem;
  color: var(--uk-primary);
}
</style>
