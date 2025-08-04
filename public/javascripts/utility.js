// Ask for confirmation before deleting
const checkDelete = () => {
  return window.confirm('Are you sure to delete it?')
}

// Toggle password type
const togglePassword = document.querySelector('#togglePassword')
const password = document.querySelector('#password')

if (togglePassword && password) {
  togglePassword.addEventListener('click', function (e) {
    // toggle the type attribute
    const type =
      password.getAttribute('type') === 'password' ? 'text' : 'password'
    password.setAttribute('type', type)
    // toggle the eye / eye slash icon
    this.classList.toggle('fa-eye')
    this.classList.toggle('fa-eye-slash')
  })
}

// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

if (themeToggle && themeIcon) {
  // Check for saved theme preference or default to light
  const currentTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
      themeToggle.title = 'Switch to light mode';
    } else {
      themeIcon.className = 'fas fa-moon';
      themeToggle.title = 'Switch to dark mode';
    }
  }
}

// Add smooth scrolling to all links
document.addEventListener('DOMContentLoaded', function() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Add loading states to forms
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function() {
      const submitBtn = this.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
      }
    });
  });
  
  // Add fade-in animation to cards
  const cards = document.querySelectorAll('.stats-card, .category-card, .record');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.1
  });
  
  cards.forEach(card => {
    observer.observe(card);
  });
});

// Currency formatter - replace $ with ₹
function formatCurrency(amount) {
  return '₹' + parseFloat(amount).toLocaleString('en-IN');
}

// Update all currency displays on the page
function updateCurrencyDisplays() {
  const currencyElements = document.querySelectorAll('[data-currency]');
  currencyElements.forEach(element => {
    const amount = element.getAttribute('data-currency');
    element.textContent = formatCurrency(amount);
  });
}

// Initialize currency formatting when DOM is loaded
document.addEventListener('DOMContentLoaded', updateCurrencyDisplays);
