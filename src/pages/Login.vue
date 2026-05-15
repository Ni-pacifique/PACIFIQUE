<template>
  <div class="login container" style="padding: 4rem 0; max-width: 400px; margin: 0 auto;">
    <div class="card">
      <h1 style="text-align: center; color: var(--uk-primary); margin-bottom: 2rem;">Student Portal</h1>
      <h2 style="text-align: center; margin-bottom: 2rem;">Login</h2>
      
      <form @submit.prevent="login" style="display: grid; gap: 1.5rem;">
        <div>
          <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Email Address</label>
          <input 
            v-model="form.email" 
            :class="{ 'error': errors.email }"
            required 
            type="email" 
            placeholder="student@unikigali.ac.rw"
            class="form-input"
            style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px;"
          >
          <span v-if="errors.email" class="error-text" style="color: #e74c3c; font-size: 0.9rem; margin-top: 0.25rem;">Please enter valid email</span>
        </div>
        
        <div>
          <label style="display: block; font-weight: 600; color: var(--uk-primary); margin-bottom: 0.5rem;">Password</label>
          <input 
            v-model="form.password"
            :class="{ 'error': errors.password }"
            required 
            type="password" 
            placeholder="••••••••"
            class="form-input"
            style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px;"
          >
          <span v-if="errors.password" class="error-text" style="color: #e74c3c; font-size: 0.9rem; margin-top: 0.25rem;">Password must be at least 6 characters</span>
        </div>
        
        <button type="submit" :disabled="loading" class="btn" style="width: 100%; font-size: 1.1rem;">
          {{ loading ? 'Signing In...' : 'Sign In' }}
        </button>
      </form>
      
      <div style="text-align: center; margin-top: 1.5rem;">
        <p style="color: var(--color-text);">Don't have an account? <router-link to="/admissions" style="color: var(--uk-primary);">Apply Now</router-link></p>
      </div>
    </div>
    
    <div v-if="message" style="text-align: center; margin-top: 2rem; padding: 1rem; border-radius: 8px;" :class="message.type === 'error' ? 'bg-error' : 'bg-success'">
      {{ message.text }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({
  email: '',
  password: ''
})

const errors = ref({})
const loading = ref(false)
const message = ref(null)

const validateForm = () => {
  errors.value = {}
  let isValid = true
  
  if (!form.value.email || !/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = true
    isValid = false
  }
  
  if (form.value.password.length < 6) {
    errors.value.password = true
    isValid = false
  }
  
  return isValid
}

const login = async () => {
  if (!validateForm()) return
  
  loading.value = true
  message.value = null
  
  // Demo login (replace with real API)
  setTimeout(() => {
    loading.value = false
    
    // Demo success with student1@student.com / password123
    if (form.value.email === 'student1@student.com' && form.value.password === 'password123') {
      message.value = { text: 'Login successful! Welcome back.', type: 'success' }
      // router.push('/dashboard') // In real app
    } else {
      message.value = { text: 'Invalid credentials. Demo: student1@student.com / password123', type: 'error' }
    }
  }, 1500)
}
</script>

<style scoped>
.form-input.error {
  border-color: #e74c3c;
}

.bg-success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.bg-error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
