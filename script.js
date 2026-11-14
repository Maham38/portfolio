

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. LocalStorage-Backed Theme Manager
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  // Retrieve theme or detect system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const initialTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');
  htmlElement.setAttribute('data-theme', initialTheme);

  // Toggle Theme on Click
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });


  // ==========================================
  // 2. High-Performance Typewriter Effect
  // ==========================================
  const typewriterText = document.getElementById('typewriter-text');
  const titles = [
    "Software Engineering Student.",
    "Full-Stack Web Developer.",
    "Mobile App Developer.",
    "Machine Learning Enthusiast.",
    "Problem Solver."
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
      // Deleting character
      typewriterText.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Speed up when deleting
    } else {
      // Typing character
      typewriterText.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Normal typing speed
    }

    // Checking states
    if (!isDeleting && charIndex === currentTitle.length) {
      // Pause at complete word
      isDeleting = true;
      typingSpeed = 2200; // Time the typed phrase stays fully printed
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Cycle to the next phrase
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 400; // Pause before starting typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Kickstart typewriter
  if (typewriterText) {
    setTimeout(type, 1000);
  }


  // ==========================================
  // 3. Mobile Hamburger Menu Drawer Toggle
  // ==========================================
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMobileMenu() {
    hamburgerMenu.classList.toggle('open');
    navMenu.classList.toggle('open');
    // Lock scrolling on background body when menu is active
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  }

  if (hamburgerMenu && navMenu) {
    hamburgerMenu.addEventListener('click', toggleMobileMenu);

    // Auto close drawer when any option link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMobileMenu();
        }
      });
    });
  }


  // ==========================================
  // 4. Intersection Observer for Active Links
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Focus window centered on viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });
        
        // Add active class to corresponding link
        const activeLink = document.getElementById(`nav-link-${id === 'home' ? 'home' : id === 'certifications' ? 'certs' : id}`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });


  // ==========================================
  // 5. Smooth Scroll Action Interceptor
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        e.preventDefault();
        
        // Offset for sticky header
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
