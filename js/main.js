/**
 * ALTEA ILLOTTO — Script principale comune
 * 100% Vanilla JS (Nessuna dipendenza esterna)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. HEADER SCROLL & COMPARSA DOPO L'HERO (NELLA HOME)
    const header = document.getElementById('header');
    const hero = document.getElementById('hero');
    const isHome = document.body.classList.contains('home') || !!hero;

    if (header) {
        const updateHeader = () => {
            if (isHome && hero) {
                // Nella Home appare solo quando si comincia a uscire dall'hero
                const triggerPoint = Math.max(hero.offsetHeight - 140, 200);
                if (window.scrollY > triggerPoint) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            } else {
                // Nelle altre pagine è sempre visibile e acquista ombra allo scroll
                if (window.scrollY > 20) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        };
        window.addEventListener('scroll', updateHeader, { passive: true });
        updateHeader();
    }

    // 2. MENU HAMBURGER MOBILE
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    if (hamburger && nav) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            nav.classList.toggle('open');
        });

        // Chiude il menu quando si clicca su un link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('open');
            });
        });

        // Chiude il menu se si clicca fuori
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                nav.classList.remove('open');
            }
        });
    }

    // 3. ANIMAZIONI FADE-IN (INTERSECTION OBSERVER)
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
        const appearOptions = {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        };
        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        }, appearOptions);

        fadeElements.forEach(el => appearOnScroll.observe(el));
    } else {
        // Fallback per browser senza IntersectionObserver
        fadeElements.forEach(el => el.classList.add('show'));
    }

    // 4. SLIDESHOW HERO AUTOMATICO E LEGGERO
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        const slides = heroBg.querySelectorAll('.hero-slide');
        if (slides.length > 1) {
            let current = 0;
            setInterval(() => {
                slides[current].classList.remove('active');
                current = (current + 1) % slides.length;
                slides[current].classList.add('active');
            }, 6500);
        }
    }

    // 5. TABS SCHEDE TECNICHE DEI VINI (se presenti nella pagina)
    const schedaTabs = document.getElementById('schedaTabs');
    if (schedaTabs) {
        const tabs = schedaTabs.querySelectorAll('.scheda-tab');
        const panels = document.querySelectorAll('.scheda-panel');

        function switchTab(targetWine) {
            tabs.forEach(t => {
                if (t.dataset.target === targetWine) {
                    t.classList.add('active');
                } else {
                    t.classList.remove('active');
                }
            });
            panels.forEach(p => {
                if (p.id === `panel-${targetWine}`) {
                    p.classList.add('active');
                } else {
                    p.classList.remove('active');
                }
            });
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                switchTab(tab.dataset.target);
            });
        });

        // Pulsanti "Vedi Scheda" dalle card dei vini
        document.querySelectorAll('a[data-wine]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetWine = btn.dataset.wine;
                if (targetWine) {
                    switchTab(targetWine);
                }
            });
        });
    }

    // 6. FILTRO RAPIDO LOCALI E RISTORANTI (in dove.html)
    const filterButtons = document.querySelectorAll('.locali-filter-bar .filter-btn');
    const localItems = document.querySelectorAll('.lista-locali li');
    if (filterButtons.length > 0 && localItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;

                localItems.forEach(item => {
                    if (filter === 'all') {
                        item.style.display = 'flex';
                    } else {
                        const zones = (item.dataset.zone || '').split(' ');
                        if (zones.includes(filter)) {
                            item.style.display = 'flex';
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // 7. LIGHTBOX INTERATTIVO PER LA GALLERIA (con frecce e swipe)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

    if (lightbox && lightboxImg && galleryItems.length > 0) {
        let currentIndex = 0;

        function showImage(index) {
            if (index < 0) index = galleryItems.length - 1;
            if (index >= galleryItems.length) index = 0;
            currentIndex = index;

            const item = galleryItems[currentIndex];
            const src = item.dataset.img || item.querySelector('img')?.src;
            const caption = item.dataset.caption || item.querySelector('.gallery-caption p')?.textContent || '';

            lightboxImg.src = src;
            if (lightboxCaption) {
                lightboxCaption.textContent = caption;
            }
        }

        galleryItems.forEach((item, idx) => {
            item.addEventListener('click', () => {
                showImage(idx);
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showImage(currentIndex - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showImage(currentIndex + 1);
            });
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });

        // Touch swipe support per smartphone
        let touchStartX = 0;
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 50) {
                showImage(currentIndex + 1); // Swipe verso sinistra -> immagine successiva
            } else if (touchEndX - touchStartX > 50) {
                showImage(currentIndex - 1); // Swipe verso destra -> immagine precedente
            }
        }, { passive: true });
    }

    // 8. GESTIONE AJAX DEI MODULI DI CONTATTO (WEB3FORMS)
    const forms = document.querySelectorAll('.ajax-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const resultDiv = form.querySelector('.form-result') || document.getElementById('result');
            const originalText = submitBtn ? submitBtn.innerText : 'Invia';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerText = 'Invio in corso...';
            }
            if (resultDiv) {
                resultDiv.innerText = 'Invio in corso...';
                resultDiv.style.color = 'var(--text)';
            }

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                const resJson = await response.json();
                if (response.status === 200) {
                    if (resultDiv) {
                        resultDiv.innerText = resJson.message || 'Messaggio inviato con successo! Vi risponderemo al più presto.';
                        resultDiv.style.color = '#2e7d32';
                    }
                    form.reset();
                } else {
                    if (resultDiv) {
                        resultDiv.innerText = resJson.message || 'Si è verificato un errore.';
                        resultDiv.style.color = '#c62828';
                    }
                }
            })
            .catch(err => {
                console.error('Errore invio:', err);
                if (resultDiv) {
                    resultDiv.innerText = 'Si è verificato un errore di connessione. Riprova più tardi.';
                    resultDiv.style.color = '#c62828';
                }
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }
            });
        });
    });
});
