import ClipboardJS from './lib/clipboard.js';
import FsLightbox from './lib/fslightbox.js';
import { initKudrlinky } from './kudrlinky.js';

document.addEventListener('DOMContentLoaded', function () {
    initKudrlinky();

    const clipboardButton = document.querySelector('.macaw-copy-link');

    if (clipboardButton) {
        initializeClipboard(clipboardButton);
    }

    // Úvodní fotka článku – obalíme celý <picture>, aby zůstal výběr velikosti podle <source>
    const featurePicture = document.querySelector('.gh-feature-image picture');
    if (featurePicture) {
        setupFeatureLightbox(featurePicture);
    }

    // Původní logo v textu se v CSS ukazuje jako lavička podle období, zvětšením by vyskočil starý obrázek
    const images = document.querySelectorAll('.kg-image-card img:not([src*="dovolit-si-logo-newsletter"]), .kg-gallery-card img');
    if (featurePicture || images.length > 0) {
        images.forEach(setupLightbox);
        // Inicializace FsLightbox po nastavení obrázků - refreshFsLightbox znovu projde všechny odkazy
        setTimeout(() => {
            if (typeof window.refreshFsLightbox === 'function') {
                window.refreshFsLightbox();
            }
        }, 100);
    }

    function initializeClipboard(button) {
        try {
            new ClipboardJS(button);

            button.addEventListener('click', function (event) {
                event.preventDefault();
                button.classList.add('copy-is-active');
                setTimeout(() => {
                    button.classList.remove('copy-is-active');
                }, 3000);
            });
        } catch (error) {
            console.warn('Clipboard initialization failed:', error);
        }
    }

    function setupLightbox(image) {
        if (!image || !image.parentNode) return;
        
        try {
            const wrapper = createLightboxWrapper(image.src);
            image.parentNode.insertBefore(wrapper, image.parentNode.firstChild);
            wrapper.appendChild(image);
        } catch (error) {
            console.warn('Lightbox setup failed:', error);
        }
    }

    function setupFeatureLightbox(picture) {
        const image = picture.querySelector('img');
        if (!image) return;

        try {
            const wrapper = createLightboxWrapper(image.currentSrc || image.src);
            picture.parentNode.insertBefore(wrapper, picture);
            wrapper.appendChild(picture);
        } catch (error) {
            console.warn('Lightbox setup failed:', error);
        }
    }

    function createLightboxWrapper(src) {
        const wrapper = document.createElement('a');
        wrapper.setAttribute('data-no-swup', '');
        wrapper.setAttribute('data-fslightbox', '');
        wrapper.setAttribute('href', src);
        wrapper.setAttribute('aria-label', 'Click for Lightbox');
        return wrapper;
    }
});
