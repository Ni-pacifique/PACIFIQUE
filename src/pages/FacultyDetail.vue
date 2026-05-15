<template>
  <div class="faculty-detail container" style="padding: 4rem 0;">
    <div v-if="faculty" class="faculty-hero" :style="`background: linear-gradient(135deg, ${faculty.color}44, ${faculty.color}88); padding: 3rem 0; text-align: center; border-radius: 20px; margin-bottom: 3rem;`">
      <div>
        <h1 style="color: white; font-size: 3rem; margin-bottom: 1rem;">{{ faculty.name }}</h1>
        <p style="font-size: 1.3rem; color: rgba(255,255,255,0.9);">{{ faculty.tagline }}</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-bottom: 4rem;">
      <div>
        <div class="card">
          <h2 style="color: var(--uk-primary);">About the Faculty</h2>
          <p style="margin-top: 1rem; line-height: 1.7;">{{ faculty.description }}</p>
        </div>
        
        <div class="card" style="margin-top: 2rem;">
          <h2 style="color: var(--uk-primary);">Programs Offered</h2>
          <ul style="margin-top: 1rem; padding-left: 1.5rem;">
            <li v-for="(prog, index) in faculty.programs" :key="index" style="margin-bottom: 0.5rem;">{{ prog }}</li>
          </ul>
        </div>
      </div>
      
      <div>
        <div class="card">
          <h2 style="color: var(--uk-primary);">Leadership & Staff</h2>
          <p style="margin-top: 1rem;"><strong>{{ faculty.dean }}</strong></p>
          <p style="margin-top: 1rem;">{{ faculty.staffCount }} dedicated faculty members</p>
        </div>
        
        <div class="card" style="margin-top: 2rem;">
          <h2 style="color: var(--uk-primary);">Latest News</h2>
          <div v-for="news in faculty.news.slice(0,3)" :key="news.date" style="padding: 1rem; border-left: 4px solid var(--uk-accent); margin-bottom: 1rem; background: var(--color-background-mute);">
            <h4 style="margin-bottom: 0.5rem;">{{ news.title }}</h4>
            <p style="font-size: 0.95rem; color: var(--color-text);">{{ news.excerpt }}</p>
            <small style="color: #666;">{{ news.date }}</small>
          </div>
        </div>
      </div>
    </div>

    <div style="text-align: center;">
      <router-link to="/faculties" class="btn" style="margin-right: 1rem;">← Back to Faculties</router-link>
      <a :href="faculty.applyLink" class="btn btn-accent">Apply to This Faculty</a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const facultyId = parseInt(route.params.id)

const facultiesData = [
  {
    id: 1,
    name: 'Faculty of Engineering',
    tagline: 'Building Tomorrow\'s Innovators',
    color: '#2196F3',
    dean: 'Dean: Prof. Eng. Sarah Johnson, PhD',
    staffCount: 45,
    description: 'The Faculty of Engineering offers cutting-edge programs in Civil, Computer Science, Electrical, and Mechanical Engineering. Our graduates are leaders in Rwanda\'s infrastructure development and tech industry.',
    programs: ['BSc Civil Engineering (4 yrs)', 'BSc Computer Science (4 yrs)', 'BSc Electrical Engineering (4 yrs)', 'MSc Engineering Management (2 yrs)', 'PhD Engineering'],
    news: [
      { title: 'New Computer Lab Opened', excerpt: 'State-of-the-art facility with AI and robotics labs', date: '2024-03-15' },
      { title: 'Engineering Hackathon Winners', excerpt: 'Students win national competition', date: '2024-02-28' }
    ],
    applyLink: '/admissions#engineering'
  },
  {
    id: 2,
    name: 'Faculty of Business',
    tagline: 'Shaping Business Leaders',
    color: '#FF9800',
    dean: 'Dean: Dr. Michael Brown, DBA',
    staffCount: 38,
    description: 'Preparing the next generation of entrepreneurs and managers with practical business education rooted in African context.',
    programs: ['BBA Accounting (4 yrs)', 'BBA Marketing (4 yrs)', 'MBA General (2 yrs)', 'MBA Finance (2 yrs)'],
    news: [
      { title: 'Business Plan Competition', excerpt: 'Student startups win seed funding', date: '2024-04-01' }
    ],
    applyLink: '/admissions#business'
  },
  // Add abbreviated for others to fit
  {
    id: 3,
    name: 'Faculty of Law',
    tagline: 'Justice for Tomorrow',
    color: '#9C27B0',
    dean: 'Dean: Prof. Legal Expert, LLM',
    staffCount: 25,
    description: 'Rwanda\'s premier law faculty producing legal professionals for national and international practice.',
    programs: ['LLB (4 yrs)', 'Postgraduate Diploma in Legal Practice', 'Master of Laws (LLM)'],
    news: [{ title: 'Moot Court Champions', excerpt: 'National champions', date: '2024-03-20' }],
    applyLink: '/admissions#law'
  },
  {
    id: 4,
    name: 'Faculty of Medicine',
    tagline: 'Healing Rwanda',
    color: '#F44336',
    dean: 'Dean: Dr. Health Smith, MD',
    staffCount: 60,
    description: 'Training Rwanda\'s next generation of doctors, nurses, and public health experts.',
    programs: ['MBChB (6 yrs)', 'BSc Nursing (4 yrs)', 'Master of Public Health (2 yrs)'],
    news: [{ title: 'New Simulation Lab', excerpt: 'Advanced medical training facility', date: '2024-04-10' }],
    applyLink: '/admissions#medicine'
  },
  {
    id: 5,
    name: 'Faculty of Education',
    tagline: 'Educating Educators',
    color: '#4CAF50',
    dean: 'Dean: Prof. Teacher, PhD',
    staffCount: 32,
    description: 'Preparing teachers and educational leaders for Rwanda\'s classrooms.',
    programs: ['BEd Sciences (4 yrs)', 'BEd Arts (4 yrs)', 'MEd Educational Leadership (2 yrs)'],
    news: [{ title: 'Teacher Training Workshop', excerpt: 'New pedagogy methods', date: '2024-03-05' }],
    applyLink: '/admissions#education'
  },
  {
    id: 6,
    name: 'Faculty of Social Sciences',
    tagline: 'Understanding Society',
    color: '#607D8B',
    dean: 'Dean: Dr. Social Sciences',
    staffCount: 28,
    description: 'Exploring human behavior, economics, and governance.',
    programs: ['BA Economics (4 yrs)', 'BA Sociology (4 yrs)', 'MSc Development Studies (2 yrs)'],
    news: [{ title: 'Economic Policy Seminar', excerpt: 'Government officials attend', date: '2024-04-05' }],
    applyLink: '/admissions#social'
  },
  {
    id: 7,
    name: 'Faculty of Sciences',
    tagline: 'Discovering Nature',
    color: '#00BCD4',
    dean: 'Dean: Prof. Science Lead, PhD',
    staffCount: 35,
    description: 'Fundamental sciences driving research and innovation.',
    programs: ['BSc Mathematics (4 yrs)', 'BSc Physics (4 yrs)', 'MSc Biotechnology (2 yrs)'],
    news: [{ title: 'Science Fair Awards', excerpt: 'Students win regional prizes', date: '2024-02-15' }],
    applyLink: '/admissions#science'
  },
  {
    id: 8,
    name: 'Faculty of Arts',
    tagline: 'Creative Expression',
    color: '#E91E63',
    dean: 'Dean: Dr. Arts Director',
    staffCount: 22,
    description: 'Nurturing creativity and cultural understanding.',
    programs: ['BA English Literature (4 yrs)', 'BA History (4 yrs)', 'MA Linguistics (2 yrs)'],
    news: [{ title: 'Art Exhibition', excerpt: 'Student works displayed', date: '2024-03-25' }],
    applyLink: '/admissions#arts'
  },
  {
    id: 9,
    name: 'Faculty of Agriculture',
    tagline: 'Feeding the Nation',
    color: '#8BC34A',
    dean: 'Dean: Prof. Agri Expert, PhD',
    staffCount: 40,
    description: 'Sustainable agriculture for food security.',
    programs: ['BSc Agronomy (4 yrs)', 'BSc Animal Production (4 yrs)', 'MSc Agribusiness (2 yrs)'],
    news: [{ title: 'Crop Research Breakthrough', excerpt: 'New drought-resistant varieties', date: '2024-04-12' }],
    applyLink: '/admissions#agriculture'
  },
  {
    id: 10,
    name: 'Faculty of ICT',
    tagline: 'Digital Rwanda',
    color: '#9C27B0',
    dean: 'Dean: Dr. Tech Innovator, PhD',
    staffCount: 50,
    description: 'Powering Rwanda\'s digital transformation.',
    programs: ['BSc Software Engineering (4 yrs)', 'BSc Cybersecurity (4 yrs)', 'MSc Data Science (2 yrs)'],
    news: [{ title: 'Coding Bootcamp Graduates', excerpt: '100% employment rate', date: '2024-03-30' }],
    applyLink: '/admissions#ict'
  }
]

const faculty = computed(() => facultiesData.find(f => f.id === facultyId) || null)
</script>

<style scoped>
.faculty-detail .card {
  padding: 2rem;
}

.faculty-hero {
  margin-bottom: 3rem;
}
</style>
