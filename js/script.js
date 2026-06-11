/**
 * PawSHub Core Client Script
 * Contains interactive elements: Sticky Navbar, Mobile Navigation Toggle,
 * Scroll Reveal Animations, Back to Top, and Affiliate Link Logging.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navigation & Progress Bar
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
      navbar.classList.remove('py-5');
      navbar.classList.add('py-3');
    } else {
      navbar.classList.remove('navbar-scrolled');
      navbar.classList.add('py-5');
      navbar.classList.remove('py-3');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      
      // Toggle menu icons
      if (menuIconOpen && menuIconClose) {
        menuIconOpen.classList.toggle('hidden');
        menuIconClose.classList.toggle('hidden');
      }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.classList.remove('hidden');
          menuIconClose.classList.add('hidden');
        }
      });
    });
  }

  // 3. Smooth Scrolling for Navigation Links (Local anchors)
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 4. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal-element');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to observe again
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 5. Back to Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  const handleBackToTopVisibility = () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  if (backToTopBtn) {
    window.addEventListener('scroll', handleBackToTopVisibility);
    
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 6. Affiliate Button Click Tracking and Conversion Toast Creator
  const affiliateButtons = document.querySelectorAll('a[href*="your-affiliate-link.com"]');
  
  // Custom elegant toast notification during redirect
  const showToast = (productName, price) => {
    const existingToast = document.getElementById('affiliate-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.id = 'affiliate-toast';
    toast.className = 'fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white py-3 px-6 rounded-full shadow-2xl flex items-center gap-3 z-50 transition-all duration-300 opacity-0 translate-y-3';
    toast.innerHTML = `
      <svg class="animate-spin h-4 w-4 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span class="text-xs sm:text-sm font-medium">Checking best price for <strong>${productName}</strong>...</span>
    `;

    document.body.appendChild(toast);
    
    // Trigger transition Reflow
    setTimeout(() => {
      toast.classList.remove('opacity-0', 'translate-y-3');
      toast.classList.add('opacity-100', 'translate-y-0');
    }, 10);

    // Fade out after 2.5s
    setTimeout(() => {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'translate-y-3');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  };

  affiliateButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Find parent card to determine product name and price
      const card = this.closest('.pin-card') || this.closest('.product-detail-container');
      const productName = card ? (card.querySelector('h3')?.textContent || card.querySelector('h1')?.textContent || 'this special deal') : 'the affiliate product';
      const productPrice = card ? (card.querySelector('.product-price')?.textContent || 'Current Price') : 'Best Price';

      // Required: Affiliate button click tracking
      console.log(`[Pinterest Affiliate Tracking] Affiliate link clicked - Product: "${productName.trim()}" | Price: ${productPrice.trim()} | Link: ${this.href}`);

      // Elegant loading notification style redirection
      showToast(productName.trim(), productPrice.trim());
      
      // Smooth visual confirmation before redirection
      e.preventDefault();
      setTimeout(() => {
        window.open(this.href, '_blank', 'noopener,noreferrer');
      }, 800);
    });
  });

  // Newsletter Submit handler with mock beautiful feedback
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        // Show success alert/ui state
        const submitBtn = newsletterForm.querySelector('button');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="h-5 w-5 animate-bounce mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        `;
        
        console.log(`[Newsletter Sign-up] Email: ${emailInput.value}`);
        
        setTimeout(() => {
          emailInput.value = '';
          submitBtn.innerHTML = 'Subscribed! 🐾';
          submitBtn.classList.remove('bg-orange-500', 'hover:bg-orange-600');
          submitBtn.classList.add('bg-teal-600');
          
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            submitBtn.classList.remove('bg-teal-600');
            submitBtn.classList.add('bg-orange-500', 'hover:bg-orange-600');
          }, 3000);
        }, 1200);
      }
    });
  }
});
