
// Responsive Navbar
const menu = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
menu.onclick = () => {
  menu.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};
window.onscroll = () => {
  navbar.classList.remove("active");
  menu.classList.remove("bx-x");
};

// 1. Smooth Scroll for Nav Links
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 2. Animated Counters (add counters in HTML for demo)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.counter').forEach(counter => {
    counter.innerText = '0';
    const updateCounter = () => {
      const target = +counter.getAttribute('data-target');
      const c = +counter.innerText;
      const increment = target / 100;
      if (c < target) {
        counter.innerText = `${Math.ceil(c + increment)}`;
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCounter();
  });
});

// 3. Reveal on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// 4. Button Ripple Effect
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.classList.add('ripple');
    circle.style.left = `${e.offsetX}px`;
    circle.style.top = `${e.offsetY}px`;
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// 5. Testimonials Slider (add testimonials in HTML for demo)
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
if (testimonials.length > 0) {
  setInterval(() => {
    testimonials[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    testimonials[currentTestimonial].classList.add('active');
  }, 4000);
}

// 6. Parallax Effect on Hero Image
const heroImg = document.querySelector('.home-img img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    heroImg.style.transform = `translateY(${window.scrollY * 0.1}px)`;
  });
}

// 7. Floating CTA Button
const ctaBtn = document.createElement('a');
ctaBtn.href = '#contact';
ctaBtn.className = 'floating-cta';
ctaBtn.innerHTML = '<i class="bx bx-message-dots"></i> Contact Us';
document.body.appendChild(ctaBtn);

// 8. Lightbox for Chef Images
document.querySelectorAll('.chef-box img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', function() {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    const lightboxImg = document.createElement('img');
    lightboxImg.src = this.src;
    lightboxImg.className = 'lightbox-img';
    overlay.appendChild(lightboxImg);
    document.body.appendChild(overlay);
    overlay.onclick = () => overlay.remove();
  });
});

// 9. Form Validation
const form = document.querySelector('.contact-form form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = 'red';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });
    if (valid) {
      alert('Thank you for contacting us!');
      form.reset();
    }
  });
}

// 10. Back-to-Top Button
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '<i class="bx bx-chevron-up"></i>';
document.body.appendChild(backToTop);
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
window.addEventListener('scroll', () => {
  backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
});
