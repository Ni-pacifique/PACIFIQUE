import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Faculties from '../pages/Faculties.vue'
import FacultyDetail from '../pages/FacultyDetail.vue'
import About from '../pages/About.vue'
import Programs from '../pages/Programs.vue'
import Admissions from '../pages/Admissions.vue'
import Contact from '../pages/Contact.vue'
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/faculties', component: Faculties },
  { path: '/programs', component: Programs },
  { path: '/admissions', component: Admissions },
  { path: '/contact', component: Contact },
  { path: '/login', component: Login },
{ path: '/faculty/:id', component: FacultyDetail }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router