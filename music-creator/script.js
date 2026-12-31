// תפריט למובייל
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// בדיקות בסיסיות לטפסים
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(field, message) {
  const error = field.querySelector('.error');
  const input = field.querySelector('input, select, textarea');
  if (error) {
    error.textContent = message;
  }
  field.classList.add('invalid');
  if (input) {
    input.setAttribute('aria-invalid', 'true');
  }
}

function clearError(field) {
  const input = field.querySelector('input, select, textarea');
  field.classList.remove('invalid');
  if (input) {
    input.removeAttribute('aria-invalid');
  }
}

document.querySelectorAll('form[data-validate]').forEach((form) => {
  const message = form.querySelector('.form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll('.field').forEach((field) => {
      clearError(field);
      const input = field.querySelector('input, select, textarea');
      if (!input) return;

      if (input.required && !String(input.value).trim() && input.type !== 'checkbox') {
        showError(field, 'שדה זה חובה');
        valid = false;
      } else if (input.type === 'email' && input.value && !emailPattern.test(input.value)) {
        showError(field, 'כתובת האימייל אינה תקינה');
        valid = false;
      } else if (input.type === 'checkbox' && input.required && !input.checked) {
        showError(field, 'יש לאשר את התנאים כדי להמשיך');
        valid = false;
      }
    });

    if (message) {
      message.classList.add('show');
      message.textContent = valid
        ? 'הטופס תקין. כדי לשמור את הפרטים צריך לחבר את האתר לשירות שמקבל טפסים (למשל Formspree).'
        : 'יש לתקן את השדות המסומנים ולנסות שוב.';
    }

    const firstInvalid = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
    if (firstInvalid && !valid) {
      firstInvalid.focus();
    }
  });
});
