<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-section">
<h3>UMWAMINIYO Pacifique University</h3>
        <p>Excellence in Education, Research, and Innovation</p>
      </div>
      <div class="footer-section">
        <h4>Quick Links</h4>
        <router-link to="/about">About</router-link>
        <router-link to="/faculties">Faculties</router-link>
        <router-link to="/programs">Programs</router-link>
        <router-link to="/admissions">Admissions</router-link>
      </div>
      <div class="footer-section">
        <h4>Contact</h4>
        <p>UPKK Kigali, Rwanda</p>
        <p>Phone: +250796824140</p>
        <p>Email: umwaminiyopacifique@gmail.com</p>
      </div>
      <div class="footer-section">
        <h4>Follow Us</h4>
        <div class="social-links">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p> Pacifique's University of Kigali. .</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #1a1a1a;
  color: white;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 0 2rem;
}

.footer-section h3,
.footer-section h4 {
  color: #d4af37;
  margin-bottom: 1rem;
}

.footer-section p,
.footer-section a {
  color: #ccc;
  text-decoration: none;
  line-height: 1.6;
}

.footer-section a:hover {
  color: white;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-bottom {
  border-top: 1px solid #333;
  margin-top: 2rem;
  padding-top: 1rem;
  text-align: center;
  padding: 0 2rem;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }
}
</style>
