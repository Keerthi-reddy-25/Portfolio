// Accessible Form Validation Example
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;
            
            const nameInput = document.getElementById("name");
            const emailInput = document.getElementById("email");
            const messageInput = document.getElementById("message");
            
            // Name validation
            if (!nameInput.value.trim()) {
                nameInput.setAttribute("aria-invalid", "true");
                isValid = false;
            } else {
                nameInput.removeAttribute("aria-invalid");
            }
            
            // Email validation (simple regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                emailInput.setAttribute("aria-invalid", "true");
                isValid = false;
            } else {
                emailInput.removeAttribute("aria-invalid");
            }
            
            // Message validation
            if (!messageInput.value.trim()) {
                messageInput.setAttribute("aria-invalid", "true");
                isValid = false;
            } else {
                messageInput.removeAttribute("aria-invalid");
            }
            
            if (isValid) {
                // Announce success to screen readers
                const announcement = document.createElement("div");
                announcement.setAttribute("role", "status");
                announcement.setAttribute("aria-live", "polite");
                announcement.classList.add("visually-hidden");
                announcement.textContent = "Your message has been sent successfully.";
                document.body.appendChild(announcement);
                
                // Reset form
                form.reset();
                alert("Message sent successfully!"); // Fallback for visual users
                
                // Cleanup announcement
                setTimeout(() => {
                    announcement.remove();
                }, 3000);
            } else {
                // Focus the first invalid field for better accessibility
                const firstInvalid = form.querySelector('[aria-invalid="true"]');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
            }
        });

        // Clear aria-invalid on input to give immediate feedback
        const inputs = form.querySelectorAll("input, textarea");
        inputs.forEach(input => {
            input.addEventListener("input", () => {
                input.removeAttribute("aria-invalid");
            });
        });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggle.setAttribute('aria-pressed', currentTheme === 'light');

        themeToggle.addEventListener('click', () => {
            const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.setAttribute('aria-pressed', newTheme === 'light');
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });
    }

    // Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
