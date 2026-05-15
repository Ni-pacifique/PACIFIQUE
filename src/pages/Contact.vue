<template>
  <div class="contact container" style="padding: 4rem 0;">
    <!-- Contact Info -->
    <section style="margin-bottom: 4rem;">
      <h1 style="text-align: center; color: var(--uk-primary); margin-bottom: 1rem;">Contact Us</h1>
      <p style="text-align: center; font-size: 1.2rem; max-width: 600px; margin: 0 auto 4rem;">
        Get in touch with University of Kigali. We're here to help with your questions.
      </p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 3rem;">
        <div class="card">
          <h3 style="color: var(--uk-primary);">Visit Us</h3>
          <p><strong>Address:</strong> KK 541 Street, Kigali, Rwanda</p>
          <p><strong>PO Box:</strong> 4285 Kigali</p>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255.461013492683!2d30.127998615262!3d-1.9493753999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwNTYnNTguMwKiMTgnMTguNwOiMzDCsDAxJzIzLjQiUQ!5e0!3m2!1sen!2srw!4v1234567890" 
            width="100%" 
            height="250" 
            style="border:0; border-radius: 12px;" 
            allowfullscreen="" 
            loading="lazy">
          </iframe>
        </div>
        
        <div class="contact-info">
          <div class="card" style="margin-bottom: 1.5rem;">
            <h3 style="color: var(--uk-accent);">Phone & Email</h3>
            <p><strong>Main:</strong> +250 796824140</p>
            <p><strong>Admissions:</strong> +250 96824140</p>
            <p><strong>Academic:</strong>umwaminiyopacifique@gmail.com</p>
            <p><strong>General:</strong> umwaminiyopacifique@gmail.com</p>
          </div>
          
          <div class="card">
            <h3 style="color: var(--uk-accent);">Office Hours</h3>
            <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
            <p>Saturday: 9:00 AM - 1:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section>
      <div class="card" style="max-width: 700px; margin: 0 auto;">
        <h2 style="text-align: center; color: var(--uk-primary); margin-bottom: 2rem;">Send us a Message</h2>
        <form @submit.prevent="sendMessage" style="display: grid; gap: 1.5rem;">
          <div>
            <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Full Name *</label>
            <input v-model="form.name" required type="text" class="form-input" style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px;">
          </div>
          
          <div>
            <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Email *</label>
            <input v-model="form.email" required type="email" class="form-input" style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px;">
          </div>
          
          <div>
            <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Subject *</label>
            <input v-model="form.subject" required type="text" class="form-input" style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px;">
          </div>
          
          <div>
            <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Message *</label>
            <textarea v-model="form.message" required rows="6" class="form-input" style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px; resize: vertical;"></textarea>
          </div>
          
          <button type="submit" class="btn btn-accent" style="width: 100%; font-size: 1.1rem; padding: 1rem;">Send Message</button>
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
  subject: '',
  message: ''
})

const sendMessage = () => {
  // Demo submission
  alert(`Thank you, ${form.value.name}!\nYour message has been sent successfully. (Demo)`)
  form.value = { name: '', email: '', subject: '', message: '' }
}
</script>

<style scoped>
.form-input:focus {
  outline: none;
  border-color: var(--uk-primary);
  box-shadow: 0 0 0 3px rgba(0,48,135,0.1);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
</style>
