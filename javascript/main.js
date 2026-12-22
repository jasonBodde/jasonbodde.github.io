// Portfolio website: language switch (NL/EN), footer year, mobile menu and scroll animations.
(function () {
    'use strict';

    // ---------- Language ----------
    // The HTML contains the Dutch text (the default language). English translations
    // live in lang/en.json. Elements with data-i18n="key" get their text replaced;
    // data-i18n-alt, data-i18n-content and data-i18n-aria-label do the same for
    // those attributes. The NL/EN buttons switch; the choice is remembered.
    const DEFAULT_LANG = 'nl';
    const SUPPORTED = ['nl', 'en'];
    const ATTRIBUTES = ['alt', 'content', 'aria-label'];
    let englishPromise = null;

    function savedLanguage() {
        try {
            const saved = localStorage.getItem('lang');
            return SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
        } catch (e) {
            return DEFAULT_LANG; // localStorage can be blocked (private mode)
        }
    }

    function loadEnglish() {
        if (!englishPromise) {
            englishPromise = fetch('lang/en.json')
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Could not load lang/en.json (' + response.status + ')');
                    }
                    return response.json();
                })
                .catch(function (error) {
                    englishPromise = null; // allow a retry later
                    throw error;
                });
        }
        return englishPromise;
    }

    // dictionary = null means: restore the original Dutch text from the HTML
    function translatePage(dictionary) {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (!el.hasAttribute('data-i18n-original')) {
                el.setAttribute('data-i18n-original', el.textContent);
            }
            const value = dictionary ? dictionary[el.getAttribute('data-i18n')] : undefined;
            el.textContent = value !== undefined ? value : el.getAttribute('data-i18n-original');
        });

        ATTRIBUTES.forEach(function (attr) {
            document.querySelectorAll('[data-i18n-' + attr + ']').forEach(function (el) {
                const original = 'data-i18n-original-' + attr;
                if (!el.hasAttribute(original)) {
                    el.setAttribute(original, el.getAttribute(attr) || '');
                }
                const value = dictionary ? dictionary[el.getAttribute('data-i18n-' + attr)] : undefined;
                el.setAttribute(attr, value !== undefined ? value : el.getAttribute(original));
            });
        });
    }

    function markActiveButton(lang) {
        document.querySelectorAll('.lang-btn').forEach(function (button) {
            const isActive = button.getAttribute('data-lang') === lang;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    }

    function setLanguage(lang) {
        function apply(dictionary) {
            translatePage(dictionary);
            const shown = dictionary ? 'en' : 'nl';
            document.documentElement.lang = shown;
            markActiveButton(shown);
        }

        if (lang === 'en') {
            loadEnglish().then(apply).catch(function (error) {
                console.warn(error);
                apply(null); // fall back to Dutch
            });
        } else {
            apply(null);
        }
    }

    function initLanguage() {
        document.querySelectorAll('.lang-btn').forEach(function (button) {
            button.addEventListener('click', function () {
                const lang = button.getAttribute('data-lang');
                try {
                    localStorage.setItem('lang', lang);
                } catch (e) {
                    // ignore: the choice just won't be remembered
                }
                setLanguage(lang);
            });
        });
        setLanguage(savedLanguage());
    }

    // ---------- Footer year ----------
    function initYear() {
        const year = String(new Date().getFullYear());
        document.querySelectorAll('.current-year').forEach(function (el) {
            el.textContent = year;
        });
    }

    // ---------- Scroll animations ----------
    function initAnimations() {
        const elements = document.querySelectorAll('.card, .about-me');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion || !('IntersectionObserver' in window)) {
            elements.forEach(function (el) {
                el.classList.add('animate-in');
            });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -50px 0px' });

        elements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // ---------- Mobile menu ----------
    // Close the collapsed menu after a link is clicked, so the page is visible again.
    function initMenu() {
        const menu = document.getElementById('navbarNav');
        if (!menu || !window.bootstrap) {
            return;
        }
        menu.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                if (menu.classList.contains('show')) {
                    window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
                }
            });
        });
    }

    function init() {
        initYear();
        initMenu();
        initLanguage();
        initAnimations();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
