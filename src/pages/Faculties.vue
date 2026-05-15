<template>
  <div class="faculties container" style="padding: 4rem 0;">
    <h1 style="text-align: center; color: var(--uk-primary); margin-bottom: 3rem;">Our Faculties</h1>
    <p style="text-align: center; max-width: 800px; margin: 0 auto 4rem; font-size: 1.2rem;">
      University of Kigali offers diverse academic programs through 10 specialized faculties.
    </p>
    
    <div class="faculties-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem;">
      <router-link v-for="faculty in faculties" :key="faculty.id" :to="`/faculty/${faculty.id}`" class="faculty-card">
        <div class="card">
          <h3 style="color: var(--uk-primary); margin-bottom: 1rem;">{{ faculty.name }}</h3>
          <p>{{ faculty.dean }}</p>
          <ul style="margin-top: 1rem; padding-left: 1.2rem;">
            <li v-for="prog in faculty.programs.slice(0,3)" :key="prog">{{ prog }}</li>
          </ul>
          <a :href="`/faculty/${faculty.id}`" class="btn" style="margin-top: 1rem; display: block;">Learn More</a>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const faculties = computed(() => [
  { id: 1, name: 'Faculty of Engineering', dean: 'Dean: Prof. Eng. Sarah Johnson', programs: ['Civil Engineering', 'Computer Science', 'Electrical Engineering'] },
  { id: 2, name: 'Faculty of Business', dean: 'Dean: Dr. Michael Brown', programs: ['MBA', 'Accounting', 'Marketing'] },
  { id: 3, name: 'Faculty of Law', dean: 'Dean: Prof. Legal Expert', programs: ['LLB', 'International Law', 'Corporate Law'] },
  { id: 4, name: 'Faculty of Medicine', dean: 'Dean: Dr. Health Smith', programs: ['MBChB', 'Nursing', 'Public Health'] },
  { id: 5, name: 'Faculty of Education', dean: 'Dean: Prof. Teacher', programs: ['B.Ed', 'Educational Management', 'Science Education'] },
  { id: 6, name: 'Faculty of Social Sciences', dean: 'Dean: Dr. Social', programs: ['Economics', 'Sociology', 'Political Science'] },
  { id: 7, name: 'Faculty of Sciences', dean: 'Dean: Prof. Science Lead', programs: ['Mathematics', 'Physics', 'Biology'] },
  { id: 8, name: 'Faculty of Arts', dean: 'Dean: Dr. Arts Director', programs: ['Literature', 'History', 'Languages'] },
  { id: 9, name: 'Faculty of Agriculture', dean: 'Dean: Prof. Agri Expert', programs: ['Agronomy', 'Animal Science', 'Agribusiness'] },
  { id: 10, name: 'Faculty of ICT', dean: 'Dean: Dr. Tech Innovator', programs: ['Software Engineering', 'Cybersecurity', 'Data Science'] }
])
</script>

<style scoped>
.faculty-card {
  text-decoration: none;
  color: inherit;
}

.faculty-card:hover .card {
  transform: translateY(-5px);
}
</style>
