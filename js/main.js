// Project Modal Details
        const projectModal = document.getElementById('project-modal');
        let activeProjectTrigger = null;

        function openModal(id) {
            const content = document.getElementById('modal-content');
            const isEnglish = window.currentLanguage === 'en';
            const data = isEnglish && window.projectDetailsEn
                ? window.projectDetailsEn[id]
                : window.projectDetails[id];

            if (data) {
                const isOpening = !projectModal.open;
                if (isOpening) {
                    activeProjectTrigger = document.activeElement;
                    activeProjectTrigger.setAttribute('aria-expanded', 'true');
                }
                window.activeProjectId = id;
                content.innerHTML = `
                    <span class="text-xs font-bold text-orange-500 uppercase tracking-wider block mb-1">${data.period}</span>
                    <h3 id="project-modal-title" class="text-2xl font-bold text-slate-900 mb-3">${data.title}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed mb-5">${data.description}</p>
                    <h4 class="font-bold text-slate-800 text-sm mb-3">${isEnglish ? 'Project Highlights:' : 'Détails des Réalisations :'}</h4>
                    <ul class="space-y-3 mb-6">
                        ${data.highlights.map(item => `<li class="flex items-start gap-2 text-sm text-slate-700"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" style="width:1em;height:1em;display:inline-block;vertical-align:-0.125em" class="text-orange-500 mt-1"><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg> <span>${item}</span></li>`).join('')}
                    </ul>
                    <button type="button" onclick="closeModal()" class="project-modal-close w-full py-3 rounded-xl text-sm font-bold transition-colors" aria-label="${isEnglish ? 'Close project details' : 'Fermer les détails du projet'}">${isEnglish ? 'Close' : 'Fermer'}</button>
                `;
                if (isOpening) {
                    projectModal.showModal();
                    projectModal.querySelector('.project-modal-icon-close').focus();
                }
            }
        }

        function closeModal() {
            if (projectModal.open) projectModal.close();
        }

        projectModal.addEventListener('close', () => {
            window.activeProjectId = null;
            if (activeProjectTrigger && activeProjectTrigger.isConnected) {
                activeProjectTrigger.setAttribute('aria-expanded', 'false');
                activeProjectTrigger.focus();
            }
            activeProjectTrigger = null;
        });
        projectModal.addEventListener('click', event => {
            if (event.target === projectModal) closeModal();
        });

        window.refreshProjectModal = () => {
            if (window.activeProjectId) openModal(window.activeProjectId);
        };

        // Project Filters
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('bg-orange-500', 'text-white', 'active');
                    b.classList.add('bg-white', 'text-slate-700');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.remove('bg-white', 'text-slate-700');
                btn.classList.add('bg-orange-500', 'text-white', 'active');
                btn.setAttribute('aria-pressed', 'true');

                const filter = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const categories = card.getAttribute('data-category');
                    if (filter === 'all' || categories.includes(filter)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // Mobile Nav Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !isOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        });
        mobileLinks.forEach(link => link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }));

        // Header email shortcut
        const emailPopover = document.getElementById('email-popover');
        const emailPopoverTriggers = document.querySelectorAll('.email-popover-trigger');
        let activeEmailPopoverTrigger = null;

        function positionEmailPopover(trigger) {
            const container = emailPopover.parentElement;
            const containerBounds = container.getBoundingClientRect();
            const triggerBounds = trigger.getBoundingClientRect();
            const popoverWidth = emailPopover.offsetWidth;
            const originLeft = containerBounds.left + container.clientLeft;
            const triggerCenter = triggerBounds.left + triggerBounds.width / 2;
            const viewportGutter = 16;
            const viewportWidth = document.documentElement.clientWidth;
            const minLeft = viewportGutter - originLeft;
            const maxLeft = viewportWidth - viewportGutter - originLeft - popoverWidth;
            const left = Math.max(minLeft, Math.min(maxLeft, triggerCenter - originLeft - popoverWidth / 2));
            const arrowLeft = Math.max(8, Math.min(popoverWidth - 20, triggerCenter - originLeft - left - 6));

            emailPopover.style.left = `${left}px`;
            emailPopover.style.right = 'auto';
            emailPopover.style.setProperty('--email-popover-arrow-left', `${arrowLeft}px`);
        }

        function setEmailPopoverOpen(isOpen, trigger = activeEmailPopoverTrigger) {
            emailPopover.classList.toggle('hidden', !isOpen);
            if (isOpen && trigger) {
                activeEmailPopoverTrigger = trigger;
                positionEmailPopover(trigger);
            } else if (!isOpen) {
                activeEmailPopoverTrigger = null;
            }
            emailPopoverTriggers.forEach(trigger => {
                trigger.setAttribute('aria-expanded', String(isOpen));
            });
        }

        emailPopoverTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                setEmailPopoverOpen(emailPopover.classList.contains('hidden'), trigger);
            });
        });

        window.addEventListener('resize', () => {
            if (activeEmailPopoverTrigger && !emailPopover.classList.contains('hidden')) {
                positionEmailPopover(activeEmailPopoverTrigger);
            }
        });

        document.addEventListener('click', event => {
            if (!emailPopover.contains(event.target) &&
                !Array.from(emailPopoverTriggers).some(trigger => trigger.contains(event.target))) {
                setEmailPopoverOpen(false);
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                setEmailPopoverOpen(false);
                if (projectModal.open) {
                    event.preventDefault();
                    closeModal();
                }
                if (cvPreviewModal.open) {
                    event.preventDefault();
                    closeCVPreview();
                }
                if (certificatePreviewModal.open) {
                    event.preventDefault();
                    closeCertificatePreview();
                }
            }
        }, true);

        const cvPreviewModal = document.getElementById('cv-preview-modal');
        const cvPreviewFrame = document.getElementById('cv-preview-frame');
        const cvPreviewOpen = document.getElementById('cv-preview-open');
        const cvPreviewDownload = document.getElementById('cv-preview-download');
        const cvDownloadTrigger = document.getElementById('cv-download-trigger');
        const cvDocuments = {
            fr: {
                url: 'assets/cv.pdf',
                filename: 'CV_Najmeddine_Gharbi_FR.pdf',
                title: 'Aperçu du CV en français'
            },
            en: {
                url: 'assets/cv-en.pdf',
                filename: 'CV_Najmeddine_Gharbi_EN.pdf',
                title: 'English CV preview'
            }
        };

        function setCVPreviewLanguage(language) {
            const documentDetails = cvDocuments[language];
            if (!documentDetails) {
                console.error(`Unsupported CV language: ${language}`);
                return;
            }

            cvPreviewFrame.src = `${documentDetails.url}#view=FitH`;
            cvPreviewFrame.title = documentDetails.title;
            cvPreviewOpen.href = documentDetails.url;
            cvPreviewDownload.href = documentDetails.url;
            cvPreviewDownload.download = documentDetails.filename;

            document.querySelectorAll('[data-cv-language]').forEach(button => {
                const isActive = button.dataset.cvLanguage === language;
                button.setAttribute('aria-pressed', String(isActive));
            });
        }

        function openCVPreview() {
            setCVPreviewLanguage(window.currentLanguage === 'en' ? 'en' : 'fr');
            cvPreviewModal.showModal();
            cvDownloadTrigger.setAttribute('aria-expanded', 'true');
            document.getElementById('cv-preview-close').focus();
        }

        function closeCVPreview() {
            if (!cvPreviewModal.open) return;
            cvPreviewModal.close();
            cvDownloadTrigger.setAttribute('aria-expanded', 'false');
            cvPreviewFrame.src = 'about:blank';
        }

        cvPreviewModal.addEventListener('close', () => {
            cvDownloadTrigger.setAttribute('aria-expanded', 'false');
            cvPreviewFrame.src = 'about:blank';
        });

        cvPreviewModal.addEventListener('click', event => {
            if (event.target === cvPreviewModal) closeCVPreview();
        });

        const certificatePreviewModal = document.getElementById('certificate-preview-modal');
        let certificateViewTrigger = null;

        function openCertificatePreview(src, title, trigger) {
            certificateViewTrigger = trigger;
            document.getElementById('certificate-preview-title').textContent = title;
            const previewImage = certificatePreviewModal.querySelector('.certificate-preview-image');
            previewImage.src = src;
            previewImage.alt = title;
            certificatePreviewModal.showModal();
            certificateViewTrigger.setAttribute('aria-expanded', 'true');
            document.getElementById('certificate-preview-close').focus();
        }

        function closeCertificatePreview() {
            if (!certificatePreviewModal.open) return;
            certificatePreviewModal.close();
            if (certificateViewTrigger) {
                certificateViewTrigger.setAttribute('aria-expanded', 'false');
                certificateViewTrigger.focus();
            }
        }

        certificatePreviewModal.addEventListener('close', () => {
            if (certificateViewTrigger) {
                certificateViewTrigger.setAttribute('aria-expanded', 'false');
                certificateViewTrigger.focus();
            }
        });

        certificatePreviewModal.addEventListener('click', event => {
            if (event.target === certificatePreviewModal) closeCertificatePreview();
        });

        document.querySelectorAll('[data-cv-language]').forEach(button => {
            button.addEventListener('click', () => setCVPreviewLanguage(button.dataset.cvLanguage));
        });

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const revealSelectors = [
            '#hero .hero-availability',
            '#hero .hero-name',
            '#hero .hero-tagline',
            '#hero .hero-portrait-column',
            'section[id]:not(#hero) .text-center.max-w-3xl',
            '#about .space-y-6.text-slate-600',
            '#about .grid > div',
            '#projects .project-card',
            '#skills .grid > div',
            '#certificates article',
            '#timeline .max-w-4xl > .group',
            '#engagement .grid > div',
            '#contact .contact-details',
            '#contact .contact-form-column'
        ];
        const revealTargets = [...new Set(
            revealSelectors.flatMap(selector => Array.from(document.querySelectorAll(selector)))
        )];

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealTargets.forEach(target => target.classList.add('is-revealed'));
        } else {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

            revealTargets.forEach((target, index) => {
                target.classList.add('reveal-on-scroll');
                target.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`);
                revealObserver.observe(target);
            });
        }

        if (!prefersReducedMotion) {
            const heroSection = document.getElementById('hero');
            const heroMarks = heroSection
                ? Array.from(heroSection.querySelectorAll('.hero-mark'))
                : [];
            const heroPortrait = heroSection
                ? heroSection.querySelector('.hero-portrait')
                : null;

            if (heroSection) {
                let heroPointerFrame = 0;
                heroSection.addEventListener('pointermove', event => {
                    if (heroPointerFrame) return;
                    const bounds = heroSection.getBoundingClientRect();
                    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
                    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;

                    heroPointerFrame = window.requestAnimationFrame(() => {
                        heroMarks.forEach((mark, index) => {
                            const depth = 7 + (index % 3) * 4;
                            mark.style.setProperty('--hero-x', `${normalizedX * depth}px`);
                            mark.style.setProperty('--hero-y', `${normalizedY * depth}px`);
                        });

                        if (heroPortrait) {
                            heroPortrait.style.setProperty('--portrait-x', `${normalizedX * 7}px`);
                            heroPortrait.style.setProperty('--portrait-y', `${normalizedY * 5}px`);
                        }
                        heroPointerFrame = 0;
                    });
                });

                heroSection.addEventListener('pointerleave', () => {
                    heroMarks.forEach(mark => {
                        mark.style.setProperty('--hero-x', '0');
                        mark.style.setProperty('--hero-y', '0');
                    });
                    if (heroPortrait) {
                        heroPortrait.style.setProperty('--portrait-x', '0');
                        heroPortrait.style.setProperty('--portrait-y', '0');
                    }
                });
            }

        }

        const scrollProgress = document.createElement('div');
        scrollProgress.className = 'scroll-progress';
        scrollProgress.setAttribute('aria-hidden', 'true');
        document.body.appendChild(scrollProgress);

        const backToTop = document.createElement('button');
        backToTop.type = 'button';
        backToTop.className = 'back-to-top';
        backToTop.setAttribute('aria-label', 'Retour en haut / Back to top');
        backToTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5m-7 7 7-7 7 7"/></svg>';
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
        document.body.appendChild(backToTop);

        const header = document.querySelector('header.glass-header');
        const nav = header.querySelector('nav');
        const navItems = Array.from(nav.querySelectorAll('a[href^="#"]'))
            .filter(link => link.getAttribute('href') !== '#contact')
            .map(link => ({
                link,
                section: document.getElementById(link.getAttribute('href').slice(1))
            }))
            .filter(item => item.section);
        const parallaxItems = Array.from(document.querySelectorAll('.construction-bg-icon'));
        const scrollNavLinkIntoView = link => {
            window.setTimeout(() => {
                if (!link.classList.contains('is-current') || nav.scrollWidth <= nav.clientWidth) {
                    return;
                }
                const navBounds = nav.getBoundingClientRect();
                const linkBounds = link.getBoundingClientRect();
                const targetScroll = nav.scrollLeft + linkBounds.left + linkBounds.width / 2 -
                    navBounds.left - nav.clientWidth / 2;
                nav.scrollTo({
                    left: Math.max(0, Math.min(nav.scrollWidth - nav.clientWidth, targetScroll)),
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            }, 240);
        };
        let scrollUpdateScheduled = false;
        const updateScrollEffects = () => {
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
            scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
            backToTop.classList.toggle('is-visible', window.scrollY > 420);
            if (!prefersReducedMotion && window.innerWidth > 640) {
                parallaxItems.forEach(item => {
                    const speed = Number.parseFloat(item.dataset.parallaxSpeed);
                    const offset = Math.max(-64, Math.min(64, window.scrollY * speed));
                    item.style.setProperty('--parallax-offset', `${offset}px`);
                });
            }
            const isScrolled = window.scrollY > 80;
            const wasScrolled = header.classList.contains('is-scrolled');
            header.classList.toggle('is-scrolled', isScrolled);
            if (isScrolled && !wasScrolled) {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                setEmailPopoverOpen(false);
            }
            const activePoint = window.innerHeight * 0.3;
            let currentNavItem = null;
            navItems.forEach(item => {
                if (item.section.getBoundingClientRect().top <= activePoint) {
                    currentNavItem = item;
                }
            });
            navItems.forEach(({ link }) => {
                const isCurrent = isScrolled && currentNavItem && currentNavItem.link === link;
                const wasCurrent = link.classList.contains('is-current');
                link.classList.toggle('is-current', Boolean(isCurrent));
                if (isCurrent) {
                    link.setAttribute('aria-current', 'location');
                    if (!wasCurrent) {
                        scrollNavLinkIntoView(link);
                    }
                } else {
                    link.removeAttribute('aria-current');
                }
            });
            scrollUpdateScheduled = false;
        };

        window.addEventListener('scroll', () => {
            if (!scrollUpdateScheduled) {
                scrollUpdateScheduled = true;
                window.requestAnimationFrame(updateScrollEffects);
            }
        }, { passive: true });
        updateScrollEffects();

        const aboutGallery = document.getElementById('about-gallery');
        if (aboutGallery) {
            const gallerySlides = Array.from(aboutGallery.querySelectorAll('[data-gallery-slide]'));
            const galleryDots = Array.from(aboutGallery.querySelectorAll('[data-gallery-dot]'));
            const previousButton = aboutGallery.querySelector('[data-gallery-previous]');
            const nextButton = aboutGallery.querySelector('[data-gallery-next]');
            let currentSlide = 0;
            let autoAdvanceTimer;
            let isPointerOverGallery = false;
            let isGalleryVisible = !('IntersectionObserver' in window);

            const normalizeSlide = index => (index + gallerySlides.length) % gallerySlides.length;

            const layoutGallery = () => {
                const compact = window.innerWidth < 768;
                const spread = compact ? 38 : 58;
                const depth = compact ? 150 : 190;
                gallerySlides.forEach((slide, slideIndex) => {
                    let distance = slideIndex - currentSlide;
                    if (distance > gallerySlides.length / 2) distance -= gallerySlides.length;
                    if (distance < -gallerySlides.length / 2) distance += gallerySlides.length;
                    const back = Math.max(0, distance);
                    const visible = Math.abs(distance) <= (compact ? 2 : 4.5);
                    slide.style.transform = `translate(-50%, -50%) translateX(${back === 0 ? 0 : distance * spread}px) translateZ(${-depth * distance}px) rotateY(${distance >= 0 ? -8 : 0}deg)`;
                    slide.style.opacity = visible ? (distance < 0 ? Math.max(0, 1 + distance) : 1) : 0;
                    slide.style.filter = compact
                        ? 'none'
                        : `brightness(${Math.max(0.25, 1 - back * 0.18)}) blur(${Math.min(6, back * 1.5)}px)`;
                    slide.style.zIndex = String(2000 - Math.abs(distance) * 20);
                    slide.style.pointerEvents = visible ? 'auto' : 'none';
                    slide.setAttribute('aria-hidden', String(slideIndex !== currentSlide));
                    const tint = slide.querySelector('.depth-carousel__tint');
                    if (tint) tint.style.opacity = String(Math.min(0.82, back * 0.22));
                });
            };

            const showGallerySlide = index => {
                currentSlide = normalizeSlide(index);
                galleryDots.forEach((dot, dotIndex) => {
                    dot.classList.toggle('is-active', dotIndex === currentSlide);
                    dot.setAttribute('aria-selected', String(dotIndex === currentSlide));
                });
                layoutGallery();
            };

            const stopGalleryTimer = () => {
                window.clearInterval(autoAdvanceTimer);
            };

            const startGalleryTimer = () => {
                stopGalleryTimer();
                if (gallerySlides.length > 1 && !prefersReducedMotion &&
                    isGalleryVisible && !document.hidden && !isPointerOverGallery) {
                    autoAdvanceTimer = window.setInterval(() => {
                        showGallerySlide(currentSlide + 1);
                    }, 2000);
                }
            };

            if (gallerySlides.length > 1) {
                previousButton.addEventListener('click', () => {
                    showGallerySlide(currentSlide - 1);
                    startGalleryTimer();
                });
                nextButton.addEventListener('click', () => {
                    showGallerySlide(currentSlide + 1);
                    startGalleryTimer();
                });
                galleryDots.forEach((dot, index) => {
                    dot.addEventListener('click', () => {
                        showGallerySlide(index);
                        startGalleryTimer();
                    });
                });
                let pointerStartX = null;
                aboutGallery.addEventListener('pointerdown', event => {
                    pointerStartX = event.clientX;
                });
                aboutGallery.addEventListener('pointerup', event => {
                    if (pointerStartX === null) return;
                    const distance = event.clientX - pointerStartX;
                    pointerStartX = null;
                    if (Math.abs(distance) > 45) {
                        showGallerySlide(currentSlide + (distance < 0 ? 1 : -1));
                        startGalleryTimer();
                    }
                });
                aboutGallery.addEventListener('keydown', event => {
                    if (event.key === 'ArrowLeft') {
                        showGallerySlide(currentSlide - 1);
                        startGalleryTimer();
                    } else if (event.key === 'ArrowRight') {
                        showGallerySlide(currentSlide + 1);
                        startGalleryTimer();
                    }
                });
                aboutGallery.addEventListener('mouseenter', () => {
                    isPointerOverGallery = true;
                    stopGalleryTimer();
                });
                aboutGallery.addEventListener('mouseleave', () => {
                    isPointerOverGallery = false;
                    startGalleryTimer();
                });
                window.addEventListener('resize', layoutGallery);
                document.addEventListener('visibilitychange', startGalleryTimer);
                showGallerySlide(0);
                startGalleryTimer();

                if ('IntersectionObserver' in window) {
                    const galleryVisibilityObserver = new IntersectionObserver(entries => {
                        const visible = entries.some(entry => entry.isIntersecting);
                        if (isGalleryVisible !== visible) {
                            isGalleryVisible = visible;
                            if (visible) {
                                startGalleryTimer();
                            } else {
                                stopGalleryTimer();
                            }
                        }
                    }, { threshold: 0.1 });
                    galleryVisibilityObserver.observe(aboutGallery);
                }
            }
        }
