/* ==========================================================================
   LUXURY WEDDING INVITATION - INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // 1. AOS (Animate On Scroll) Initialization
    // ----------------------------------------------------------------------
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-back',
            once: true,
            mirror: false
        });
    }

    // ----------------------------------------------------------------------
    // 2. Navigation Scroll & Active Section Effects
    // ----------------------------------------------------------------------
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    const mobileToggle = document.querySelector('.nav-mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    // Toggle navbar styling on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Update active nav link based on scroll position using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // Mobile navigation hamburger menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinksContainer.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinksContainer.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            if (mobileToggle) {
                mobileToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinksContainer.classList.contains('active') && !navbar.contains(e.target)) {
            navLinksContainer.classList.remove('active');
            if (mobileToggle) {
                mobileToggle.querySelector('i').className = 'fas fa-bars';
            }
        }
    });


    // ----------------------------------------------------------------------
    // 3. Audio & Music Control System
    // ----------------------------------------------------------------------
    const musicToggleBtn = document.getElementById('music-toggle');
    const musicIcon = document.getElementById('music-icon');
    const bgMusic = document.getElementById('wedding-bg-music');
    let isMusicPlaying = false;

    // Set audio volume to be soft and ambient
    if (bgMusic) {
        bgMusic.volume = 0.35;
    }

    function playMusic() {
        if (bgMusic) {
            bgMusic.play()
                .then(() => {
                    isMusicPlaying = true;
                    musicIcon.className = 'fas fa-volume-up';
                    musicToggleBtn.classList.add('playing');
                })
                .catch(err => {
                    console.log("Autoplay was blocked by browser. Music will play on user interaction.", err);
                });
        }
    }

    function pauseMusic() {
        if (bgMusic) {
            bgMusic.pause();
            isMusicPlaying = false;
            musicIcon.className = 'fas fa-volume-mute';
            musicToggleBtn.classList.remove('playing');
        }
    }

    if (musicToggleBtn && bgMusic) {
        musicToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMusicPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }
        });
    }

    // Play music once on first general user interaction
    const startAudioOnInteraction = () => {
        if (!isMusicPlaying) {
            playMusic();
        }
        document.removeEventListener('click', startAudioOnInteraction);
        document.removeEventListener('scroll', startAudioOnInteraction);
        document.removeEventListener('touchstart', startAudioOnInteraction);
    };
    document.addEventListener('click', startAudioOnInteraction);
    document.addEventListener('scroll', startAudioOnInteraction);
    document.addEventListener('touchstart', startAudioOnInteraction);


    // ----------------------------------------------------------------------
    // 4. Falling Flower Petals Engine
    // ----------------------------------------------------------------------
    const petalsContainer = document.getElementById('petals-container');
    const maxPetals = 20;

    function createPetal() {
        if (petalsContainer.children.length >= maxPetals) return;

        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize petal properties for organic, natural motion
        const size = Math.random() * 15 + 10; // 10px to 25px
        const left = Math.random() * 100; // 0% to 100% of viewport width
        const duration = Math.random() * 8 + 6; // 6s to 14s falling speed
        const delay = Math.random() * 4; // up to 4s starting offset
        const rotation = Math.random() * 360; // initial angle
        
        // Custom color variations within blush pink palette
        const hue = Math.floor(Math.random() * 10) + 350; // 350 to 360 (Rose Pink Hues)
        const light = Math.floor(Math.random() * 10) + 80;  // 80% to 90% lightness
        petal.style.background = `linear-gradient(135deg, hsl(${hue}, 100%, ${light}%), hsl(${hue}, 100%, ${light - 10}%))`;
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}vw`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.transform = `rotate(${rotation}deg)`;

        // Clean up petal element when animation finishes
        petal.addEventListener('animationend', () => {
            petal.remove();
        });

        petalsContainer.appendChild(petal);
    }

    // Initialize initial batch and maintain flow
    for (let i = 0; i < 10; i++) {
        createPetal();
    }
    setInterval(createPetal, 700);


    // ----------------------------------------------------------------------
    // 5. Canvas Glowing Particles System
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    // Resize canvas to cover window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height + canvas.height; // start below or within viewport
            this.size = Math.random() * 3 + 1; // size of glow
            this.speedX = Math.random() * 0.6 - 0.3; // gentle drift left/right
            this.speedY = -(Math.random() * 0.8 + 0.4); // slow upwards drift
            this.alpha = Math.random() * 0.5 + 0.1; // random soft opacity
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Fade in/out particle loop
            if (this.y < 0 || this.x < 0 || this.x > canvas.width) {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + 50;
                this.alpha = 0.1;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            // Rose gold glowing color
            ctx.fillStyle = '#ffb3bc';
            // Simple shadow/glow
            ctx.shadowBlur = this.size * 2;
            ctx.shadowColor = '#ffd2d7';
            ctx.fill();
            ctx.restore();
        }
    }

    function initParticles() {
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 18000);
        particlesArray = [];
        for (let i = 0; i < Math.min(numberOfParticles, 80); i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
    window.addEventListener('resize', initParticles);


    // ----------------------------------------------------------------------
    // 6. Interactive 3D Envelope Opening State Machine
    // ----------------------------------------------------------------------
    const envelope = document.getElementById('interactive-envelope');
    let isEnvelopeOpen = false;

    if (envelope) {
        envelope.addEventListener('click', (e) => {
            // Prevent triggering twice on internal button clicks
            if (e.target.classList.contains('card-rsvp-btn')) return;

            e.stopPropagation();
            toggleEnvelope();
        });
    }

    function toggleEnvelope() {
        if (!envelope) return;

        // Auto-play music when user interactively opens the envelope
        playMusic();

        if (!isEnvelopeOpen) {
            // STEP 1: Flip to show back
            envelope.classList.add('flipped');
            
            // STEP 2: Rotate Flap Open (after flip starts)
            setTimeout(() => {
                envelope.classList.add('flap-opened');
                
                // STEP 3: Letter Slides Out (after flap is fully rotated)
                setTimeout(() => {
                    envelope.classList.add('letter-opened');
                    isEnvelopeOpen = true;
                }, 600);
            }, 800);
        } else {
            // Close sequence: reverse order
            envelope.classList.remove('letter-opened');
            
            setTimeout(() => {
                envelope.classList.remove('flap-opened');
                
                setTimeout(() => {
                    envelope.classList.remove('flipped');
                    isEnvelopeOpen = false;
                }, 600);
            }, 500);
        }
    }

    // Scroll trigger for RSVP button inside card
    const cardRsvpTrigger = document.getElementById('card-rsvp-trigger');
    if (cardRsvpTrigger) {
        cardRsvpTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSec = document.querySelector('#rsvp');
            if (targetSec) {
                targetSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }


    // ----------------------------------------------------------------------
    // 7. Wedding Countdown Timer
    // ----------------------------------------------------------------------
    // Set Target Wedding Date: June 18, 2027 at 4:00 PM
    const targetDate = new Date('June 18, 2027 16:00:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            // Wedding date reached
            document.getElementById('timer').innerHTML = "<div class='timer-celebration'>We are Married! ❤️</div>";
            clearInterval(countdownInterval);
            return;
        }

        // Time calculations
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Render values with leading zeros
        if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, '0');
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Run initially to prevent layout shift


    // ----------------------------------------------------------------------
    // 8. Custom Lightbox Gallery System
    // ----------------------------------------------------------------------
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
    const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    const lightboxPrev = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
    const lightboxNext = lightbox ? lightbox.querySelector('.lightbox-next') : null;
    
    let currentGalleryIndex = 0;

    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentGalleryIndex = index;
                openLightbox(item);
            });
        });
    }

    function openLightbox(item) {
        if (!lightbox || !lightboxImg || !lightboxCaption) return;

        const src = item.getAttribute('data-src');
        const caption = item.querySelector('.overlay-content span').innerText;

        lightboxImg.src = src;
        lightboxCaption.innerText = caption;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Unlock background scroll
    }

    function showNextImage() {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
        openLightbox(galleryItems[currentGalleryIndex]);
    }

    function showPrevImage() {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(galleryItems[currentGalleryIndex]);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);

    // Lightbox backdrop clicks close it
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard controls for lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });


    // ----------------------------------------------------------------------
    // 9. RSVP Form Processing & Confetti Celebration
    // ----------------------------------------------------------------------
    const rsvpForm = document.getElementById('wedding-rsvp-form');
    const successModal = document.getElementById('rsvp-success-modal');
    const successFeedback = document.getElementById('rsvp-modal-feedback');
    const closeSuccessBtn = document.getElementById('close-success-modal');

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch Form Inputs
            const nameInput = document.getElementById('rsvp-name').value.trim();
            const guestsInput = document.getElementById('rsvp-guests').value;
            const attendanceInput = document.getElementById('rsvp-attendance').value;
            const messageInput = document.getElementById('rsvp-message').value.trim();

            if (!nameInput) return;

            // Prepare response object
            const rsvpResponse = {
                name: nameInput,
                guests: guestsInput,
                attending: attendanceInput === 'yes',
                message: messageInput,
                timestamp: new Date().toISOString()
            };

            // Save Response inside LocalStorage Database
            let rsvpList = JSON.parse(localStorage.getItem('wedding_rsvps')) || [];
            rsvpList.push(rsvpResponse);
            localStorage.setItem('wedding_rsvps', JSON.stringify(rsvpList));

            // Setup customized feedback messages
            if (rsvpResponse.attending) {
                successFeedback.innerHTML = `Thank you, <strong>${nameInput}</strong>! We are absolutely thrilled to celebrate this magical day with you and your guests (${guestsInput} total). See you on June 18, 2027!`;
                // Celebrate with premium dual-side confetti blast!
                triggerLuxuryConfetti();
            } else {
                successFeedback.innerHTML = `Thank you, <strong>${nameInput}</strong>, for letting us know. We are sad that you won't be able to make it, but we appreciate your warm wishes!`;
            }

            // Open Success Modal
            if (successModal) {
                successModal.classList.add('active');
            }

            // Reset form inputs
            rsvpForm.reset();
        });
    }

    // Confetti Fireworks Generator using canvas-confetti library
    function triggerLuxuryConfetti() {
        if (typeof confetti !== 'undefined') {
            const duration = 3.5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

            function randomInRange(min, max) {
                return Math.random() * (max - min) + min;
            }

            const interval = setInterval(function() {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                
                // Rose-gold and pink tone palettes for confetti
                const colors = ['#ffd2d7', '#ffb3bc', '#b76e79', '#c5a880', '#ffffff'];

                // Launch from left side of screen
                confetti(Object.assign({}, defaults, {
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                    colors: colors
                }));
                // Launch from right side of screen
                confetti(Object.assign({}, defaults, {
                    particleCount,
                    origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                    colors: colors
                }));
            }, 250);
        }
    }

    // Close success modal handler
    if (closeSuccessBtn && successModal) {
        closeSuccessBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

});
