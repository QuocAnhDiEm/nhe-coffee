document.addEventListener('DOMContentLoaded', () => {

    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const id = link.getAttribute('href');
        const target = document.querySelector(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', id);
        }
      });
    });
  
    // Order Form Handler
    const orderForm = document.querySelector('form[action="#"]');
    if (orderForm) {
      orderForm.addEventListener('submit', (e) => {
        e.preventDefault(); // stop normal form submission
  
        const phone = orderForm.querySelector('input[type="tel"]');
        if (phone && !/^\d{10}$/.test(phone.value.replace(/\D/g, ''))) {
          alert('Please enter a valid 10-digit phone number (numbers only).');
          phone.focus();
          return;
        }
  
        // success message
        alert('✅ Your order has been placed successfully!');
        orderForm.reset();
      });
    }
  
    if ('loading' in HTMLImageElement.prototype) {
      document.querySelectorAll('img').forEach(img => {
        img.loading = 'lazy';
      });
    }
  });
  