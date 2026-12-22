// Portfolio website: language switch (EN/NL), footer year and scroll animations.
(function () {
    'use strict';

    // ---------- Language ----------
    // The HTML contains the English text. Dutch translations live in lang/nl.json.
    // Elements with data-i18n="key" get their text replaced; data-i18n-alt,
    // data-i18n-content and data-i18n-aria-label do the same for those attributes.
    const SUPPORTED = ['en', 'nl'];
    const ATTRIBUTES = ['alt', 'content', 'aria-label'];
    let dutchPromise = null;

    function savedLanguage() {
        try {
            return localStorage.getItem('lang');
        } catch (e) {
            return null; // localStorage can be blocked (private mode)
        }
    }

    function detectLanguage() {
        const saved = savedLanguage();
        if (SUPPORTED.includes(saved)) {
            return saved;
        }
        const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
        return preferred.toLowerCase().startsWith('nl') ? 'nl' : 'en';
    }

    function loadDutch() {
        if (!dutchPromise) {
            dutchPromise = fetch('lang/nl.json')
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Could not load lang/nl.json (' + response.status + ')');
                    }
                    return response.json();
                })
                .catch(function (error) {
                    dutchPromise = null; // allow a retry later
                    throw error;
                });
        }
        return dutchPromise;
    }

    // dictionary = null means: restore the original English text
    function translatePage(dictionary) {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (!el.hasAttribute('data-i18n-en')) {
                el.setAttribute('data-i18n-en', el.textContent);
            }
            const value = dictionary ? dictionary[el.getAttribute('data-i18n')] : undefined;
            el.textContent = value !== undefined ? value : el.getAttribute('data-i18n-en');
        });

        ATTRIBUTES.forEach(function (attr) {
            document.querySelectorAll('[data-i18n-' + attr + ']').forEach(function (el) {
                const original = 'data-i18n-en-' + attr;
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
            const shown = dictionary ? 'nl' : 'en';
            document.documentElement.lang = shown;
            markActiveButton(shown);
        }

        if (lang === 'nl') {
            loadDutch().then(apply).catch(function (error) {
                console.warn(error);
                apply(null); // fall back to English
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
        setLanguage(detectLanguage());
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

    function init() {
        initYear();
        initLanguage();
        initAnimations();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
