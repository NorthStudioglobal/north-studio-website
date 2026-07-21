// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Contact form submission with Formspree
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        contactForm.reset();
        formSuccess.style.display = 'block';
        formSuccess.textContent = "Thanks! We'll be in touch within 24 hours.";
      } else {
        formSuccess.style.display = 'block';
        formSuccess.style.background = '#dc2626';
        formSuccess.style.color = '#ffffff';
        formSuccess.textContent = 'Something went wrong. Please try again.';
      }
    } catch (error) {
      formSuccess.style.display = 'block';
      formSuccess.style.background = '#dc2626';
      formSuccess.style.color = '#ffffff';
      formSuccess.textContent = 'Network error. Please try again later.';
    }
  });
}