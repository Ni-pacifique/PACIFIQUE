<template>
  <div class="programs container" style="padding: 4rem 0;">
    <div style="text-align: center; margin-bottom: 4rem;">
      <h1 style="color: var(--uk-primary);">Academic Programs</h1>
      <p style="font-size: 1.2rem; max-width: 600px; margin: 1rem auto 0;">
        Explore our comprehensive range of undergraduate, postgraduate, and professional programs across all faculties.
      </p>
      
      <!-- Search/Filter -->
      <div style="max-width: 500px; margin: 2rem auto;">
        <input v-model="searchTerm" placeholder="Search programs..." class="form-input" style="width: 100%; padding: 1rem; border: 2px solid var(--color-border); border-radius: 8px; font-size: 1rem;">
      </div>
    </div>

    <div class="programs-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem;">
      <div v-for="faculty in filteredPrograms" :key="faculty.id" class="card">
        <h3 style="color: var(--uk-primary); margin-bottom: 1rem;">{{ faculty.name }}</h3>
        <div class="program-list">
          <div v-for="program in faculty.programs" :key="program" class="program-item" style="padding: 0.75rem 0; border-bottom: 1px solid var(--color-border);">
            <span style="font-weight: 500;">{{ program }}</span>
            <a href="#" class="btn" style="float: right; font-size: 0.9rem; padding: 0.4rem 0.8rem;">Details</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchTerm = ref('')

const allPrograms = [
  {
    id: 1,
    name: 'Faculty of Engineering',
    programs: ['BSc Civil Engineering', 'BSc Computer Science', 'BSc Electrical Engineering', 'MSc Engineering Management']
  },
  {
    id: 2,
    name: 'Faculty of Business',
    programs: ['BBA Accounting', 'BBA Marketing', 'MBA General', 'MBA Finance']
  },
  {
    id: 3,
    name: 'Faculty of Law',
    programs: ['LLB', 'Postgraduate Diploma in Legal Practice', 'Master of Laws']
  },
  {
    id: 4,
    name: 'Faculty of Medicine',
    programs: ['MBChB', 'BSc Nursing', 'Master of Public Health']
  },
  {
    id: 5,
    name: 'Faculty of Education',
    programs: ['BEd Sciences', 'BEd Arts', 'MEd Educational Leadership']
  },
  {
    id: 6,
    name: 'Faculty of Social Sciences',
    programs: ['BA Economics', 'BA Sociology', 'MSc Development Studies']
  },
  {
    id: 7,
    name: 'Faculty of Sciences',
    programs: ['BSc Mathematics', 'BSc Physics', 'MSc Biotechnology']
  },
  {
    id: 8,
    name: 'Faculty of Arts',
    programs: ['BA English Literature', 'BA History', 'MA Linguistics']
  },
  {
    id: 9,
    name: 'Faculty of Agriculture',
    programs: ['BSc Agronomy', 'BSc Animal Production', 'MSc Agribusiness']
  },
  {
    id: 10,
    name: 'Faculty of ICT',
    programs: ['BSc Software Engineering', 'BSc Cybersecurity', 'MSc Data Science']
  }
]

const filteredPrograms = computed(() => {
  if (!searchTerm.value) return allPrograms
  return allPrograms.map(faculty => ({
    ...faculty,
    programs: faculty.programs.filter(p => 
      p.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
  })).filter(faculty => faculty.programs.length > 0)
})
</script>

<style scoped>
.form-input:focus {
  outline: none;
  border-color: var(--uk-primary);
  box-shadow: 0 0 0 3px rgba(0,48,135,0.1);
}

.program-item:hover {
  background: var(--color-background-mute);
}
</style>
