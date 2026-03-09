// ─── NEXAUTH LOGIN UI ─────────────────────────────────────────────
// All original logic preserved + password strength meter added.

// ── TAB SWITCHER ──────────────────────────────────────────────────
function switchForm(form) {
  const loginForm  = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const tabLogin   = document.getElementById('tab-login');
  const tabSignup  = document.getElementById('tab-signup');
  const indicator  = document.getElementById('tabIndicator');

  if (form === 'signup') {
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
    indicator.classList.add('right');
  } else {
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
    tabSignup.classList.remove('active');
    tabLogin.classList.add('active');
    indicator.classList.remove('right');
  }
}

// ── PASSWORD VISIBILITY TOGGLE ────────────────────────────────────
document.querySelectorAll('.eye-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const input = toggle.parentElement.querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    toggle.style.opacity = input.type === 'text' ? '1' : '0.4';
  });
});

// ── PASSWORD STRENGTH METER ───────────────────────────────────────
document.getElementById('signup-password').addEventListener('input', function () {
  const val    = this.value;
  const fill   = document.getElementById('strengthFill');
  const label  = document.getElementById('strengthLabel');

  let score = 0;
  if (val.length >= 8)              score++;
  if (/[A-Z]/.test(val))            score++;
  if (/[0-9]/.test(val))            score++;
  if (/[^A-Za-z0-9]/.test(val))     score++;

  const levels = [
    { width: '0%',   color: '#ff4d6d', text: 'Password strength' },
    { width: '25%',  color: '#ff4d6d', text: 'Weak' },
    { width: '50%',  color: '#ff9f43', text: 'Fair' },
    { width: '75%',  color: '#f9c74f', text: 'Good' },
    { width: '100%', color: '#06d6a0', text: 'Strong 💪' },
  ];

  const level = val.length === 0 ? levels[0] : levels[score];
  fill.style.width      = level.width;
  fill.style.background = level.color;
  label.textContent     = level.text;
  label.style.color     = level.color;
});

// ── TOAST NOTIFICATION ────────────────────────────────────────────
function showToast(message, isError = false) {
  // Remove any existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast' + (isError ? ' error' : '');
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

// ── LOGIN SUBMIT ──────────────────────────────────────────────────
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  showToast(`✅ Welcome back, ${email}!`);
  document.getElementById('login-form').reset();
});

// ── SIGNUP SUBMIT ─────────────────────────────────────────────────
document.getElementById('signup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  showToast(`✅ Account created! Welcome, ${name}!`);
  document.getElementById('signup-form').reset();
  // Switch back to login after signup
  setTimeout(() => switchForm('login'), 1500);
});

// ── FORGOT PASSWORD ───────────────────────────────────────────────
document.getElementById('forgot-link').addEventListener('click', (e) => {
  e.preventDefault();
  const email = prompt('Enter your email address:');
  if (email) {
    showToast(`📧 Reset link sent to ${email}`);
  } else {
    showToast('⚠️ No email entered.', true);
  }
});
