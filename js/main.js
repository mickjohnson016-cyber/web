/* ============================================
   SAGIE VENTURES LIMITED — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Initialize Icons ---------- */
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
    
    // Fallback for icons that failed to render (e.g. invalid name)
    document.querySelectorAll('[data-lucide]').forEach(icon => {
      if (icon.tagName === 'I' && icon.children.length === 0) {
        icon.setAttribute('data-lucide', 'help-circle');
        lucide.createIcons({
          attrs: {
            'stroke-width': 2,
            'stroke': 'currentColor'
          },
          nameAttr: 'data-lucide',
          icons: { 'help-circle': lucide.icons.helpCircle }
        });
      }
    });
  }



  /* ---------- Header Scroll Effect ---------- */
  const header = document.querySelector('.header, .header-re');

  function handleScroll() {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile Menu Toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const navCenter = document.querySelector('.nav-center, .nav-center-re, .nav-left-re');

  if (menuToggle && navCenter) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navCenter.classList.toggle('open');
      document.body.style.overflow = navCenter.classList.contains('open') ? 'hidden' : '';
    });

    navCenter.querySelectorAll('.nav-link, .nav-link-re').forEach(link => {
      link.addEventListener('click', (e) => {
        // If it's the services dropdown link, toggle it on mobile instead of navigating
        if (window.innerWidth <= 768 && link.parentElement.classList.contains('dropdown')) {
          e.preventDefault();
          link.parentElement.classList.toggle('active');
          return;
        }

        if (!link.parentElement.classList.contains('dropdown')) {
          menuToggle.classList.remove('active');
          navCenter.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });
  }

  /* ---------- Unified Scroll-Reveal ---------- */
  const revealItems = document.querySelectorAll(
    '.fade-up, .fade-in, .reveal, .value-card, .step-card, .property-card, ' +
    '.service-detail-card, .minimal-card, .section-header, .feature-card, .modern-service-card, .footer-fade-in, .cargo-item'
  );
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible', 'reveal');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });



  /* ---------- 3D Card Carousel Shuffle ---------- */
  const cards = document.querySelectorAll('.carousel-card');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (cards.length === 3 && prevBtn && nextBtn) {
    const positions = ['pos-left', 'pos-center', 'pos-right'];
    let current = [0, 1, 2];

    function updatePositions() {
      cards.forEach((card, i) => {
        card.classList.remove('pos-left', 'pos-center', 'pos-right');
        card.classList.add(positions[current[i]]);
      });
    }

    nextBtn.addEventListener('click', () => {
      current = current.map(pos => (pos + 1) % 3);
      updatePositions();
    });

    prevBtn.addEventListener('click', () => {
      current = current.map(pos => (pos + 2) % 3);
      updatePositions();
    });

    setInterval(() => {
      current = current.map(pos => (pos + 1) % 3);
      updatePositions();
    }, 5000);
  }



  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = header ? header.offsetHeight : 80;
        window.scrollTo({
          top: target.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- Real Estate Specifics ---------- */
  const reSlides = document.querySelectorAll('.re-slide');
  if (reSlides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      reSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % reSlides.length;
      reSlides[currentSlide].classList.add('active');
    }, 5000);
  }

  // --- Search Functionality ---
  const locationInput = document.getElementById('location-input');
  const suggestionsBox = document.getElementById('search-suggestions');
  const searchBtn = document.getElementById('search-btn');
  const locations = ['London', 'Sheffield', 'Chesterfield', 'Barnsley', 'Rotherham'];

  if (locationInput && suggestionsBox) {
    locationInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase();
      suggestionsBox.innerHTML = '';
      
      if (val.length < 1) {
        suggestionsBox.style.display = 'none';
        return;
      }

      const matches = locations.filter(loc => loc.toLowerCase().includes(val));
      
      if (matches.length > 0) {
        matches.forEach(match => {
          const div = document.createElement('div');
          div.className = 'suggestion-item';
          div.innerHTML = `<i data-lucide="map-pin"></i> <span>${match}</span>`;
          div.addEventListener('click', () => {
            locationInput.value = match;
            suggestionsBox.style.display = 'none';
          });
          suggestionsBox.appendChild(div);
        });
        lucide.createIcons(); // Render icons in new items
        suggestionsBox.style.display = 'block';
      } else {
        suggestionsBox.style.display = 'none';
      }
    });

    // Close suggestions on click outside
    document.addEventListener('click', (e) => {
      if (!locationInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = 'none';
      }
    });

    searchBtn?.addEventListener('click', () => {
      const val = locationInput.value.trim();
      if (val) {
        window.location.href = `listings.html?location=${encodeURIComponent(val)}`;
      }
    });
  }

  const reRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        reRevealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.re-fade-up, .floating-card').forEach(item => {
    reRevealObserver.observe(item);
  });

  /* ---------- Contact Form Handling ---------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Reset status
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }

      // Loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending...</span>';

      const formData = new FormData(contactForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        company: formData.get('company'),
        service: formData.get('service'),
        message: formData.get('message')
      };

      try {
        const subject = `New Contact Form Submission: ${data.service || 'General'}`;
        const message = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company}\nService: ${data.service}\n\nMessage: ${data.message}`;

        const response = await fetch(`${SUPABASE_URL}/functions/v1/send-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
            'apikey': SUPABASE_ANON_KEY
          },
          body: JSON.stringify({
            subject: subject,
            message: message,
            replyTo: data.email
          })
        });

        const result = await response.json();

        if (response.ok) {
          // Success state
          contactForm.reset();
          submitBtn.innerHTML = '<span>Message Sent!</span>';
          submitBtn.style.backgroundColor = '#28a745';
          
          if (formStatus) {
            formStatus.textContent = 'Thank you! Your message has been sent successfully.';
            formStatus.classList.add('success');
          }

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            submitBtn.style.backgroundColor = '';
            if (formStatus) {
              formStatus.textContent = '';
              formStatus.classList.remove('success');
            }
          }, 6000);
          
        } else {
          throw new Error(result.error || result.message || 'Failed to send message');
        }
      } catch (error) {
        console.error('Submission Error:', error);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        if (formStatus) {
          formStatus.textContent = 'Sorry, there was an error sending your message. Please try again.';
          formStatus.classList.add('error');
        }
      }
    });
  }
});