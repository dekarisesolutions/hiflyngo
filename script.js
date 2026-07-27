document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (hamburger) {
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 3. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 4. Animated Counters
    const counters = document.querySelectorAll('.counter-val');
    let hasCounted = false;

    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const speed = 200; // lower is faster
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 10);
                        } else {
                            counter.innerText = target + (counter.getAttribute('data-plus') ? '+' : '');
                        }
                    };
                    updateCount();
                });
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.getElementById('impact');
    if (impactSection) {
        countObserver.observe(impactSection);
    }

    // 5. Gallery Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 6. Gallery Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').getAttribute('src');
                lightboxImg.setAttribute('src', imgSrc);
                lightbox.classList.add('active');
            });
        });

        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    // 7. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const isActive = header.classList.contains('active');

            // Close all open accordions
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                header.classList.add('active');
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });

    // 8. Modals
    const modals = document.querySelectorAll('.modal-overlay');
    const closeBtns = document.querySelectorAll('.close-modal');
    
    // Open Registration Modal
    const btnRegister = document.querySelectorAll('.btn-register');
    const regModal = document.getElementById('registration-modal');
    
    btnRegister.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(regModal) regModal.classList.add('active');
        });
    });

    // Open Login Modal
    const btnLogin = document.querySelectorAll('.btn-login');
    const loginModal = document.getElementById('login-modal');
    
    btnLogin.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(loginModal) loginModal.classList.add('active');
        });
    });

    // Open Admin Login Modal
    const btnAdminLogin = document.querySelectorAll('.btn-admin-login');
    const adminLoginModal = document.getElementById('admin-login-modal');
    
    btnAdminLogin.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(adminLoginModal) adminLoginModal.classList.add('active');
        });
    });

    // Close Modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modals.forEach(m => m.classList.remove('active'));
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // 9. Form Submissions (Demo)
    const regForm = document.getElementById('regForm');
    const regMsg = document.getElementById('regMsg');

    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            regMsg.style.display = 'block';
            regMsg.classList.add('success');
            regMsg.innerText = "Registration submitted successfully. This is a demo website.";
            setTimeout(() => {
                regForm.reset();
                regMsg.style.display = 'none';
                regModal.classList.remove('active');
            }, 3000);
        });
    }

    // Login Demo -> Open Dashboard
    const loginForm = document.getElementById('loginForm');
    const dashboardPreview = document.getElementById('dashboard-preview');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Close login modal
            loginModal.classList.remove('active');
            // Show Dashboard
            if(dashboardPreview) {
                dashboardPreview.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
            loginForm.reset();
        });
    }

    // Admin Login Demo -> Open Admin Dashboard
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminDashboardPreview = document.getElementById('admin-dashboard-preview');

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Close admin login modal
            adminLoginModal.classList.remove('active');
            // Show Admin Dashboard
            if(adminDashboardPreview) {
                adminDashboardPreview.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
            adminLoginForm.reset();
        });
    }

    // Close Dashboard
    const closeDashboard = document.getElementById('close-dashboard');
    if (closeDashboard) {
        closeDashboard.addEventListener('click', () => {
            if(dashboardPreview) {
                dashboardPreview.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restore scroll
            }
        });
    }

    // Close Admin Dashboard
    const closeAdminDashboard = document.getElementById('close-admin-dashboard');
    if (closeAdminDashboard) {
        closeAdminDashboard.addEventListener('click', () => {
            if(adminDashboardPreview) {
                adminDashboardPreview.style.display = 'none';
                document.body.style.overflow = 'auto'; // Restore scroll
            }
        });
    }

    // 10. Back to Top Button
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
