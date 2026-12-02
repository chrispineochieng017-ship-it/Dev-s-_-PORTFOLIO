document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', String(!isExpanded));
        this.classList.toggle('active', !isExpanded);
        navLinks.classList.toggle('active', !isExpanded);
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.focus();
        }
    });
    
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
    
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
        themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        if (theme === 'dark') {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            filterButtons.forEach(btn => {
                btn.setAttribute('aria-pressed', String(btn === button));
            });

            projectCards.forEach(card => {
                card.hidden = filter !== 'all' && card.getAttribute('data-category') !== filter;
            });
        });
    });
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const contactStatus = document.getElementById('contact-status');
        const submitButton = contactForm.querySelector('button[type="submit"]');

        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            if (contactForm.action.endsWith('/YOUR_FORM_ID')) {
                contactStatus.dataset.state = 'error';
                contactStatus.textContent = 'This form is not connected yet. Please email chrispineochieng017@gmail.com directly.';
                return;
            }

            submitButton.disabled = true;
            contactStatus.dataset.state = 'pending';
            contactStatus.textContent = 'Sending your message...';

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        Accept: 'application/json'
                    }
                });

                if (!response.ok) {
                    contactStatus.dataset.state = 'error';
                    contactStatus.textContent = 'Your message could not be sent. Please try again or email chrispineochieng017@gmail.com directly.';
                    console.error('Formspree rejected the contact form submission:', response.status);
                    return;
                }

                contactStatus.dataset.state = 'success';
                contactStatus.textContent = 'Thanks for your message. It has been sent.';
                contactForm.reset();
            } catch (error) {
                contactStatus.dataset.state = 'error';
                contactStatus.textContent = 'Unable to send your message right now. Please try again or email chrispineochieng017@gmail.com directly.';
                console.error('Contact form submission failed:', error);
            } finally {
                submitButton.disabled = false;
            }
        });
    }
});