import FsLightbox from './lib/fslightbox.js';
import { initKudrlinky } from './kudrlinky.js';
import { zpetZavre } from './lib/zpet.js';

document.addEventListener('DOMContentLoaded', function () {
    initKudrlinky();

    // Úvodní fotka článku – obalíme celý <picture>, aby zůstal výběr velikosti podle <source>
    const featurePicture = document.querySelector('.gh-feature-image picture');
    if (featurePicture) {
        setupFeatureLightbox(featurePicture);
    }

    // kresba lavičky v textu (.z-vtextu) se nezvětšuje
    const images = document.querySelectorAll('.kg-image-card:not(.z-vtextu) img, .kg-gallery-card img');
    if (featurePicture || images.length > 0) {
        images.forEach(setupLightbox);
        // Inicializace FsLightbox po nastavení obrázků - refreshFsLightbox znovu projde všechny odkazy
        setTimeout(() => {
            if (typeof window.refreshFsLightbox === 'function') {
                window.refreshFsLightbox();
                Object.values(window.fsLightboxInstances || {}).forEach((okno) => {
                    const zpet = zpetZavre(() => okno.close());
                    okno.props.onOpen = zpet.otevreno;
                    okno.props.onClose = zpet.zavreno;
                });
            }
        }, 100);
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
        wrapper.setAttribute('aria-label', 'Zvětšit fotku');
        return wrapper;
    }
});
