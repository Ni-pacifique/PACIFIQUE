<template>
  <div class="admissions container" style="padding: 4rem 0;">
    <!-- Hero -->
    <section class="hero" style="margin-bottom: 4rem;">
      <div style="text-align: center;">
        <h1 style="color: white;">Admissions</h1>
        <p style="font-size: 1.3rem; max-width: 600px; margin: 1rem auto;">Start your academic journey at University of Kigali</p>
        <a href="#application" class="btn btn-accent" style="font-size: 1.1rem;">Apply Now</a>
      </div>
    </section>

    <!-- Requirements -->
    <section class="requirements" style="margin-bottom: 4rem;">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 3rem;">Admission Requirements</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
        <div class="card">
          <h3>Undergraduate</h3>
          <ul style="margin-top: 1rem;">
            <li>Rwandan Senior 6 Certificate or equivalent</li>
            <li>Minimum 2 principal passes</li>
            <li>English proficiency</li>
          </ul>
        </div>
        <div class="card">
          <h3>Postgraduate</h3>
          <ul style="margin-top: 1rem;">
            <li>Relevant Bachelor's degree (2:1 or higher)</li>
            <li>Work experience (where applicable)</li>
            <li>Entrance exam/interview</li>
          </ul>
        </div>
        <div class="card">
          <h3>International</h3>
          <ul style="margin-top: 1rem;">
            <li>Equivalent qualifications</li>
            <li>English language test (IELTS/TOEFL)</li>
            <li>Student visa requirements</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Process -->
    <section class="process" style="margin-bottom: 4rem;">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 3rem;">Application Process</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; max-width: 1000px; margin: 0 auto;">
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">1. Choose Program</h3>
          <p>Explore our programs and select your preferred course</p>
        </div>
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">2. Online Application</h3>
          <p>Complete the online application form</p>
        </div>
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">3. Documents</h3>
          <p>Submit required documents and fees</p>
        </div>
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">4. Review</h3>
          <p>Our team reviews your application</p>
        </div>
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">5. Offer</h3>
          <p>Receive your admission offer</p>
        </div>
        <div class="card" style="text-align: center;">
          <h3 style="color: var(--uk-accent);">6. Enroll</h3>
          <p>Accept offer and complete enrollment</p>
        </div>
      </div>
    </section>

    <!-- Deadlines -->
    <section class="deadlines bg-muted" style="background: var(--color-background-mute); padding: 4rem 0; margin: 4rem 0;">
      <div class="container">
        <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 2rem;">Application Deadlines</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
          <div class="card">
            <h3 style="color: var(--uk-accent);">August Intake</h3>
            <p>Applications: January - May</p>
            <p>Offers: June</p>
          </div>
          <div class="card">
            <h3 style="color: var(--uk-accent);">January Intake</h3>
            <p>Applications: August - November</p>
            <p>Offers: December</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Application Form -->
    <section id="application" class="application">
      <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 3rem;">Start Your Application</h2>
      <div class="card" style="max-width: 600px; margin: 0 auto;">
        <form @submit.prevent="submitApplication">
          <div style="margin-bottom: 1.5rem;">
            <label>Full Name *</label>
            <input v-model="form.name" required class="form-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-border); border-radius: 6px; margin-top: 0.5rem;">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label>Email *</label>
            <input v-model="form.email" type="email" required class="form-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-border); border-radius: 6px; margin-top: 0.5rem;">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label>Program of Interest</label>
            <select v-model="form.program" class="form-input" style="width: 100%; padding: 0.75rem; border: 2px solid var(--color-border); border-radius: 6px; margin-top: 0.5rem;">
              <option>Select Program</option>
              <option>BSc Computer Science</option>
              <option>MBA</option>
              <option>LLB</option>
            </select>
          </div>
          <button type="submit" class="btn" style="width: 100%;">Submit Application</button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  program: ''
})

const submitApplication = () => {
  alert('Application submitted! (Demo) This would send to backend.')
  form.value = { name: '', email: '', program: '' }
}
</script>

<style scoped>
.form-input:focus {
  outline: none;
  border-color: var(--uk-primary);
  box-shadow: 0 0 0 3px rgba(0,48,135,0.1);
}

label {
  display: block;
  font-weight: 600;
  color: var(--uk-primary);
  margin-bottom: 0.25rem;
}
</style>
