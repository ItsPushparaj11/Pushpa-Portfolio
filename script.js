// Scroll-based active nav highlighting
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['about', 'skills', 'projects', 'contact'];

window.addEventListener('scroll', () => {
  let current = 'about';
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom > 120) {
        current = id;
        break;
      }
    }
  }
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
});

// Form validation & submission
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const successMsg = document.getElementById('success-msg');

function validate() {
  let valid = true;
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Name is required.';
    valid = false;
  }
  if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    emailError.textContent = 'Please enter a valid email.';
    valid = false;
  }
  if (!messageInput.value.trim()) {
    messageError.textContent = 'Message cannot be empty.';
    valid = false;
  }
  return valid;
}

function loadFeedbacks() {
  const container = document.getElementById('feedbacks');
  const stored = JSON.parse(localStorage.getItem('portfolio-feedbacks') || '[]');
  if (stored.length === 0) {
    container.innerHTML = '<p class="empty">No feedback yet. Be the first!</p>';
    return;
  }
  container.innerHTML = stored.slice().reverse().map(fb =>
    `<div class="fb-item">
      <div class="fb-header">
        <span class="fb-name">${fb.name}</span>
        <span class="fb-date">${new Date(fb.timestamp).toLocaleDateString()}</span>
      </div>
      <p class="fb-msg">${fb.message}</p>
    </div>`
  ).join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMsg.classList.remove('show');
  if (!validate()) return;

  const feedback = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
    timestamp: Date.now()
  };

  const stored = JSON.parse(localStorage.getItem('portfolio-feedbacks') || '[]');
  stored.push(feedback);
  localStorage.setItem('portfolio-feedbacks', JSON.stringify(stored));

  nameInput.value = '';
  emailInput.value = '';
  messageInput.value = '';

  successMsg.classList.add('show');
  setTimeout(() => successMsg.classList.remove('show'), 4000);

  loadFeedbacks();
});

// Initial load
loadFeedbacks();
