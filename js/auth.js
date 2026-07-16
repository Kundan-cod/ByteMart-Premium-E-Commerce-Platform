// ByteMart Authentication System (LocalStorage Based)

const AUTH_KEY = 'bytemart_user';
const REMEMBER_KEY = 'bytemart_remember';

// ===== USER STATE =====
const getUser = () => {
  const data = localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
};

const isLoggedIn = () => !!getUser();

const loginUser = (userData, remember = false) => {
  const user = {
    name: userData.name || userData.email.split('@')[0],
    email: userData.email,
    avatar: userData.name ? userData.name.charAt(0).toUpperCase() : userData.email.charAt(0).toUpperCase(),
    loginTime: Date.now()
  };
  if (remember) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    localStorage.setItem(REMEMBER_KEY, 'true');
  } else {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
    localStorage.removeItem(REMEMBER_KEY);
  }
  return user;
};

const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(REMEMBER_KEY);
};

// ===== VALIDATION =====
const validateLoginEmail = (email) => {
  if (!email || email.trim() === '') return 'Email is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address';
  return '';
};

const validateLoginPassword = (password) => {
  if (!password || password.trim() === '') return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return '';
};

const validateSignupName = (name) => {
  if (!name || name.trim() === '') return 'Full name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  return '';
};

// ===== NAVBAR AUTH UI =====
const renderAuthNavbar = () => {
  const user = getUser();
  const navLinks = document.querySelector('.navbar-nav');
  const mobileNav = document.getElementById('mobile-nav');
  if (!navLinks) return;

  // Remove existing auth elements
  const existingAuth = navLinks.querySelector('.navbar-auth');
  if (existingAuth) existingAuth.remove();

  const authEl = document.createElement('div');
  authEl.className = 'navbar-auth';

  if (user) {
    authEl.innerHTML = `
      <div class="navbar-user-menu" id="navbar-user-menu">
        <button class="navbar-user-btn" id="navbar-user-btn" aria-label="User menu">
          <span class="navbar-user-avatar">${user.avatar}</span>
        </button>
        <div class="navbar-user-dropdown" id="navbar-user-dropdown">
          <div class="navbar-user-info">
            <span class="navbar-user-name">${user.name}</span>
            <span class="navbar-user-email">${user.email}</span>
          </div>
          <div class="navbar-user-divider"></div>
          <a href="orders.html" class="navbar-user-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            My Orders
          </a>
          <a href="wishlist.html" class="navbar-user-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            My Wishlist
          </a>
          <button class="navbar-user-logout" id="navbar-logout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </button>
        </div>
      </div>
    `;
  } else {
    authEl.innerHTML = `
      <a href="login.html" class="navbar-nav-link navbar-login-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Sign In
      </a>
    `;
  }

  navLinks.appendChild(authEl);

  // Mobile nav auth
  if (mobileNav) {
    const existingMobileAuth = mobileNav.querySelector('.mobile-auth');
    if (existingMobileAuth) existingMobileAuth.remove();

    const mobileAuth = document.createElement('div');
    mobileAuth.className = 'mobile-auth';
    if (user) {
      mobileAuth.innerHTML = `
        <div class="mobile-auth-user">
          <span class="navbar-user-avatar">${user.avatar}</span>
          <span>${user.name}</span>
        </div>
        <a href="orders.html" class="mobile-nav-link">My Orders</a>
        <a href="wishlist.html" class="mobile-nav-link">My Wishlist</a>
        <button class="mobile-nav-link mobile-logout-btn" id="mobile-logout-btn">Sign Out</button>
      `;
    } else {
      mobileAuth.innerHTML = `<a href="login.html" class="mobile-nav-link">Sign In</a>`;
    }
    mobileNav.appendChild(mobileAuth);
  }

  // Attach event listeners
  setupAuthListeners();
};

const setupAuthListeners = () => {
  // Desktop dropdown toggle
  const userBtn = document.getElementById('navbar-user-btn');
  const dropdown = document.getElementById('navbar-user-dropdown');
  if (userBtn && dropdown) {
    userBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#navbar-user-menu')) {
        dropdown.classList.remove('active');
      }
    });
  }

  // Logout buttons
  const logoutBtn = document.getElementById('navbar-logout-btn');
  const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

  const handleLogout = () => {
    logoutUser();
    showNotification('Signed out successfully', 'success');
    setTimeout(() => window.location.reload(), 500);
  };

  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);
};

// ===== LOGIN PAGE LOGIC =====
const initLoginPage = () => {
  // If already logged in, redirect home
  if (isLoggedIn()) {
    window.location.href = 'index.html';
    return;
  }

  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const showSignupLink = document.getElementById('show-signup');
  const showLoginLink = document.getElementById('show-login');
  const loginCard = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');

  // Toggle between login and signup
  if (showSignupLink) {
    showSignupLink.addEventListener('click', (e) => {
      e.preventDefault();
      loginCard.classList.remove('active');
      loginCard.classList.add('exit');
      setTimeout(() => {
        loginCard.style.display = 'none';
        loginCard.classList.remove('exit');
        signupCard.style.display = 'block';
        requestAnimationFrame(() => signupCard.classList.add('active'));
      }, 300);
    });
  }

  if (showLoginLink) {
    showLoginLink.addEventListener('click', (e) => {
      e.preventDefault();
      signupCard.classList.remove('active');
      signupCard.classList.add('exit');
      setTimeout(() => {
        signupCard.style.display = 'none';
        signupCard.classList.remove('exit');
        loginCard.style.display = 'block';
        requestAnimationFrame(() => loginCard.classList.add('active'));
      }, 300);
    });
  }

  // Password visibility toggle
  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.innerHTML = isPassword
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    });
  });

  // Login form submission
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const remember = document.getElementById('login-remember')?.checked || false;

      // Clear previous errors
      clearErrors();

      // Validate
      const emailError = validateLoginEmail(email);
      const passwordError = validateLoginPassword(password);

      if (emailError) showFieldError('login-email', emailError);
      if (passwordError) showFieldError('login-password', passwordError);
      if (emailError || passwordError) return;

      // Simulate login
      const submitBtn = loginForm.querySelector('.auth-submit-btn');
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        loginUser({ email }, remember);
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
        submitBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          Welcome Back!
        `;

        setTimeout(() => {
          const redirect = new URLSearchParams(window.location.search).get('redirect');
          window.location.href = redirect || 'index.html';
        }, 800);
      }, 1500);
    });
  }

  // Signup form submission
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;

      clearErrors();

      const nameError = validateSignupName(name);
      const emailError = validateLoginEmail(email);
      const passwordError = validateLoginPassword(password);

      if (nameError) showFieldError('signup-name', nameError);
      if (emailError) showFieldError('signup-email', emailError);
      if (passwordError) showFieldError('signup-password', passwordError);
      if (nameError || emailError || passwordError) return;

      const submitBtn = signupForm.querySelector('.auth-submit-btn');
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        loginUser({ name, email }, true);
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');
        submitBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          Account Created!
        `;

        setTimeout(() => {
          const redirect = new URLSearchParams(window.location.search).get('redirect');
          window.location.href = redirect || 'index.html';
        }, 800);
      }, 1500);
    });
  }

  // Google sign-in (simulated)
  document.querySelectorAll('.auth-google-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.add('loading');
      setTimeout(() => {
        loginUser({ email: 'user@gmail.com', name: 'Google User' }, true);
        btn.classList.remove('loading');
        showNotification('Signed in with Google!', 'success');
        setTimeout(() => {
          const redirect = new URLSearchParams(window.location.search).get('redirect');
          window.location.href = redirect || 'index.html';
        }, 800);
      }, 1200);
    });
  });

  // Real-time validation on blur
  document.querySelectorAll('.auth-input').forEach(input => {
    input.addEventListener('blur', () => {
      const id = input.id;
      let error = '';
      if (id.includes('email')) error = validateLoginEmail(input.value);
      else if (id.includes('password')) error = validateLoginPassword(input.value);
      else if (id.includes('name')) error = validateSignupName(input.value);

      if (error) showFieldError(id, error);
      else clearFieldError(id);
    });

    input.addEventListener('input', () => {
      clearFieldError(input.id);
    });
  });
};

// ===== ERROR HELPERS =====
const showFieldError = (fieldId, message) => {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const group = field.closest('.auth-field');
  if (!group) return;
  group.classList.add('error');
  let errorEl = group.querySelector('.auth-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'auth-error';
    group.appendChild(errorEl);
  }
  errorEl.textContent = message;
};

const clearFieldError = (fieldId) => {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const group = field.closest('.auth-field');
  if (!group) return;
  group.classList.remove('error');
  const errorEl = group.querySelector('.auth-error');
  if (errorEl) errorEl.remove();
};

const clearErrors = () => {
  document.querySelectorAll('.auth-field.error').forEach(f => f.classList.remove('error'));
  document.querySelectorAll('.auth-error').forEach(e => e.remove());
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderAuthNavbar();

  // Init login page if on login.html
  if (document.getElementById('login-page')) {
    initLoginPage();
  }
});
