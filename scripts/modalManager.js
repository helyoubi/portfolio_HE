// modalManager.js
import { getCurrentLanguage } from './languageManager.js';
import { escapeHtml, renderAvatar, renderFacts, renderProjectLinks } from './projectView.js?v=20270101T1018';

export class ModalManager {
    constructor() {
        this.modal = null;
        this.activeModal = null;
        this.focusBeforeModal = null;
        this.currentLanguage = 'fr';
        this.lightbox = null;
        this.currentImages = [];
        this.currentImageIndex = 0;
        this.scrollPosition = 0;
        this.translations = {
            'fr': {
                problem: 'Le besoin', solution: 'La réponse', challenges: 'Choix techniques', technologies: 'Technologies',
                aiAssistant: 'Assistants IA utilisés', role: 'Mon rôle', period: 'Période', status: 'État',
                closeModal: 'Fermer l’étude de cas', close: 'Fermer'
            },
            'en': {
                problem: 'The need', solution: 'The answer', challenges: 'Technical choices', technologies: 'Technologies',
                aiAssistant: 'AI assistants used', role: 'My role', period: 'Period', status: 'Status',
                closeModal: 'Close case study', close: 'Close'
            }
        };
        // Initialize after DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.modal = document.getElementById('project-modal');
        if (!this.modal) {
            // Modal not found - probably not needed on this page (e.g., trainings page)
            console.log('Project modal not found - not needed on this page');
            return;
        }

        // Initialize lightbox
        this.initLightbox();

        // Get current language
        this.getCurrentLanguage();

        // Setup close button
        const closeButton = this.modal.querySelector('.modal-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.closeModal();
            });
        }

        const newCloseButton = this.modal.querySelector('.modal-action-btn');
        if (newCloseButton) {
            newCloseButton.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Handle escape key globally
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.lightbox?.style.display === 'flex') this.closeLightbox();
                else if (this.activeModal) this.closeModal();
            }
        });

        // Handle browser back button on mobile - let browser handle it naturally
        // Removed cancel event to avoid conflicts

        // Handle backdrop clicks
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal || e.target.classList.contains('modal-backdrop')) {
                this.closeModal();
            }
        });

        // Setup focus trap
        this.setupFocusTrap();
    }

    getCurrentLanguage() {
        this.currentLanguage = getCurrentLanguage();
    }

    openModal(projectData, language = null) {
        // Check if modal is available before proceeding
        if (!this.modal) {
            console.warn('Cannot open modal: modal not initialized');
            return;
        }

        if (language) {
            this.currentLanguage = language;
        } else {
            this.getCurrentLanguage();
        }

        // Store current scroll position (simplified)
        this.scrollPosition = window.pageYOffset;

        // Store current focus
        this.focusBeforeModal = document.activeElement;

        // Populate modal with project data
        this.populateModal(projectData);

        // Show modal (using div instead of dialog)
        this.modal.style.display = 'flex';
        this.activeModal = 'project-modal';

        // Hidden elements cannot scroll, so start from the top once the modal is visible.
        const body = this.modal.querySelector('.modal-body');
        if (body) body.scrollTop = 0;
        const gallery = this.modal.querySelector('#modal-gallery');
        if (gallery) gallery.scrollLeft = 0;

        this.backgroundElements = [...document.body.children]
            .filter(element => element !== this.modal && element !== this.lightbox && !['SCRIPT', 'STYLE'].includes(element.tagName))
            .map(element => ({ element, inert: element.inert }));
        this.backgroundElements.forEach(({ element }) => { element.inert = true; });

        // Simple body scroll prevention
        document.body.classList.add('modal-open');

        // Focus on close button
        const closeButton = this.modal.querySelector('.modal-close');
        if (closeButton) {
            closeButton.focus();
        }
    }

    closeModal() {
        if (!this.activeModal) return;

        if (this.lightbox?.style.display === 'flex') this.closeLightbox();
        this.backgroundElements?.forEach(({ element, inert }) => { element.inert = inert; });
        // Hide the project modal
        this.modal.style.display = 'none';
        this.activeModal = null;
        
        // Restore body immediately
        document.body.classList.remove('modal-open');
        
        // Restore scroll position
        if (this.scrollPosition !== undefined) {
            window.scrollTo(0, this.scrollPosition);
        }
        
        // Restore focus
        if (this.focusBeforeModal) {
            this.focusBeforeModal.focus();
            this.focusBeforeModal = null;
        }
    }

    populateModal(projectData) {
        const t = this.translations[this.currentLanguage];
        const fr = this.currentLanguage === 'fr';
        this.lightbox?.setAttribute('aria-label', fr ? 'Galerie du projet' : 'Project gallery');
        for (const id of ['lightbox-prev', 'lightbox-next', 'lightbox-close']) {
            const labels = { 'lightbox-prev': fr ? 'Image précédente' : 'Previous image', 'lightbox-next': fr ? 'Image suivante' : 'Next image', 'lightbox-close': fr ? 'Fermer la galerie' : 'Close gallery' };
            document.getElementById(id)?.setAttribute('aria-label', labels[id]);
        }
        this.modal.querySelector('.gallery-prev')?.setAttribute('aria-label', fr ? 'Image précédente' : 'Previous image');
        this.modal.querySelector('.gallery-next')?.setAttribute('aria-label', fr ? 'Image suivante' : 'Next image');

        // Update modal title
        const modalTitle = this.modal.querySelector('#modal-title');
        if (modalTitle) {
            modalTitle.textContent = projectData.title;
        }
        const avatar = this.modal.querySelector('#modal-avatar');
        if (avatar) avatar.innerHTML = renderAvatar(projectData, 56);
        const category = this.modal.querySelector('#modal-category');
        if (category) category.textContent = projectData.category;

        const story = this.modal.querySelector('#modal-story');
        if (story) story.innerHTML = this.renderStory(projectData, t);
        const links = this.modal.querySelector('#modal-links');
        if (links) links.innerHTML = renderProjectLinks(projectData, this.currentLanguage);

        // Update gallery
        this.updateGallery(projectData);

        // Update accessibility attributes
        const closeButton = this.modal.querySelector('.modal-close');
        if (closeButton) {
            closeButton.setAttribute('aria-label', t.closeModal);
        }

        const newCloseButton = this.modal.querySelector('.modal-action-btn');
        if (newCloseButton) {
            newCloseButton.textContent = t.close;
        }
    }

    renderStory(project, t) {
        const tags = items => `<ul class="project-stack">${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
        return `<div class="case-main">
                <p class="case-summary">${escapeHtml(project.summary)}</p>
                <h3>${t.problem}</h3>
                <p>${escapeHtml(project.problem)}</p>
                <h3>${t.solution}</h3>
                <p>${escapeHtml(project.description)}</p>
                <h3>${t.challenges}</h3>
                <dl class="case-choices">${project.challenges.map(item => `<div><dt>${escapeHtml(item.title)}</dt><dd>${escapeHtml(item.text)}</dd></div>`).join('')}</dl>
            </div>
            <aside class="case-side">
                ${renderFacts(project.facts)}
                <dl class="case-meta">
                    <div><dt>${t.role}</dt><dd>${escapeHtml(project.role)}</dd></div>
                    <div><dt>${t.period}</dt><dd>${escapeHtml(project.period)}</dd></div>
                    <div><dt>${t.status}</dt><dd>${escapeHtml(project.availability)}</dd></div>
                </dl>
                <h3>${t.technologies}</h3>
                ${tags(project.technologies)}
                <h3>${t.aiAssistant}</h3>
                ${tags(project.AIAssistant)}
            </aside>`;
    }

    updateGallery(projectData) {
        this.currentGalleryIndex = 0;
        this.currentImages = [];
        const controls = this.modal.querySelector('#gallery-controls');
        if (controls) controls.style.display = 'none';
        const galleryContainer = this.modal.querySelector('#modal-project-gallery-container');
        const galleryElement = this.modal.querySelector('#modal-gallery');

        if (projectData.gallery && projectData.gallery.length > 0) {
            if (galleryContainer) galleryContainer.style.display = 'block';
            
            if (galleryElement) {
                const enlarge = this.currentLanguage === 'fr' ? 'Agrandir' : 'Enlarge';
                galleryElement.classList.toggle('project-gallery--phone', projectData.layout === 'phone');
                galleryElement.innerHTML = projectData.gallery.map(({ src, caption, width, height }, index) => `
                    <button type="button" class="gallery-item" style="--ratio: ${width} / ${height}" data-index="${index}" aria-label="${enlarge} : ${escapeHtml(caption)}">
                        <img src="${escapeHtml(src)}" alt="" width="${width}" height="${height}" class="gallery-image" decoding="async"${index > 2 ? ' loading="lazy"' : ''}>
                        <span class="gallery-caption">${escapeHtml(caption)}</span>
                    </button>
                `).join('');
                galleryElement.onscroll = () => this.syncGalleryDot();

                // Store images for lightbox
                this.currentImages = projectData.gallery;

                // Add event listeners to images
                const galleryImages = galleryElement.querySelectorAll('.gallery-item');
                galleryImages.forEach((img, index) => {
                    img.addEventListener('click', () => {
                        this.openLightbox(index, projectData.title);
                    });
                });

                // Initialize gallery controls if more than one image
                if (projectData.gallery.length > 1) {
                    this.initGalleryControls(projectData.gallery.length);
                }
            }
        } else {
            if (galleryContainer) galleryContainer.style.display = 'none';
        }
    }

    initGalleryControls(imageCount) {
        const controlsContainer = this.modal.querySelector('#gallery-controls');
        const dotsContainer = this.modal.querySelector('#gallery-dots');
        const prevBtn = this.modal.querySelector('.gallery-prev');
        const nextBtn = this.modal.querySelector('.gallery-next');

        if (controlsContainer) controlsContainer.style.display = 'flex';

        // Create dots for navigation
        if (dotsContainer) {
            dotsContainer.innerHTML = Array.from({ length: imageCount }, (_, index) => `
                <button type="button" class="gallery-dot ${index === 0 ? 'active' : ''}"
                        data-index="${index}" 
                        aria-label="${this.currentLanguage === 'fr' ? 'Voir l’image' : 'Go to image'} ${index + 1}">
                </button>
            `).join('');

            // Add click handlers to dots
            dotsContainer.onclick = (e) => {
                if (e.target.classList.contains('gallery-dot')) {
                    const index = parseInt(e.target.dataset.index);
                    this.goToGallerySlide(index);
                }
            };
        }

        // Add navigation button handlers
        if (prevBtn) {
            prevBtn.onclick = () => this.prevGallerySlide();
        }
        if (nextBtn) {
            nextBtn.onclick = () => this.nextGallerySlide();
        }

        this.currentGalleryIndex = 0;
        this.maxGalleryIndex = imageCount - 1;
    }

    goToGallerySlide(index) {
        const gallery = this.modal.querySelector('#modal-gallery');
        
        if (gallery) {
            const items = gallery.querySelectorAll('.gallery-item');
            this.galleryMovedAt = Date.now();
            gallery.scrollTo({
                left: items[index].offsetLeft - items[0].offsetLeft,
                behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
        }

        this.setGalleryDot(index);
    }

    setGalleryDot(index) {
        this.modal.querySelectorAll('.gallery-dot').forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === index);
            if (dotIndex === index) dot.setAttribute('aria-current', 'true');
            else dot.removeAttribute('aria-current');
        });
        this.currentGalleryIndex = index;
    }

    // Follow a swipe, but not the smooth scroll started by the buttons.
    syncGalleryDot() {
        if (Date.now() - (this.galleryMovedAt ?? 0) < 700) return;
        const gallery = this.modal.querySelector('#modal-gallery');
        const items = [...gallery.querySelectorAll('.gallery-item')];
        const atEnd = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 4;
        const distances = items.map(item => Math.abs(item.offsetLeft - items[0].offsetLeft - gallery.scrollLeft));
        this.setGalleryDot(atEnd ? items.length - 1 : distances.indexOf(Math.min(...distances)));
    }

    nextGallerySlide() {
        const nextIndex = this.currentGalleryIndex === this.maxGalleryIndex ? 0 : this.currentGalleryIndex + 1;
        this.goToGallerySlide(nextIndex);
    }

    prevGallerySlide() {
        const prevIndex = this.currentGalleryIndex === 0 ? this.maxGalleryIndex : this.currentGalleryIndex - 1;
        this.goToGallerySlide(prevIndex);
    }

    setupFocusTrap() {
        this.modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && this.activeModal) {
                const focusableElements = Array.from(this.modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                )).filter(element => element.getClientRects().length > 0);

                if (focusableElements.length === 0) return;

                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    }

    // ==================== LIGHTBOX METHODS ====================

    initLightbox() {
        this.lightbox = document.getElementById('lightbox');
        if (!this.lightbox) {
            console.error('Lightbox not found');
            return;
        }

        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                this.closeLightbox();
            });
        }

        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', () => {
                this.previousImage();
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', () => {
                this.nextImage();
            });
        }

        // Close lightbox on backdrop click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox || e.target.classList.contains('lightbox-backdrop')) {
                this.closeLightbox();
            }
        });

        this.lightbox.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;
            const buttons = [...this.lightbox.querySelectorAll('button')].filter(button => button.getClientRects().length);
            const first = buttons[0], last = buttons[buttons.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
        // Handle arrow keys
        document.addEventListener('keydown', (e) => {
            if (this.lightbox && this.lightbox.style.display === 'flex') {
                if (e.key === 'ArrowLeft') {
                    this.previousImage();
                } else if (e.key === 'ArrowRight') {
                    this.nextImage();
                }
            }
        });
    }

    openLightbox(imageIndex, projectTitle) {
        if (!this.lightbox || !this.currentImages || this.currentImages.length === 0) {
            console.error('Lightbox or images not available');
            return;
        }

        this.lightboxTrigger = document.activeElement;
        this.currentImageIndex = imageIndex;
        this.displayLightboxImage();
        
        // Show lightbox div
        this.lightbox.style.display = 'flex';
        this.modal.inert = true;
        document.getElementById('lightbox-close')?.focus();
    }

    closeLightbox() {
        if (!this.lightbox) return;
        
        this.lightbox.style.display = 'none';
        
        this.modal.inert = false;
        this.lightboxTrigger?.focus();
    }

    displayLightboxImage() {
        if (!this.currentImages || this.currentImages.length === 0) return;

        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxCounter = document.getElementById('lightbox-counter');

        if (lightboxImage) {
            const { src, caption } = this.currentImages[this.currentImageIndex];
            lightboxImage.src = src;
            lightboxImage.alt = caption;
        }

        if (lightboxCounter) {
            lightboxCounter.textContent = `${this.currentImages[this.currentImageIndex].caption} (${this.currentImageIndex + 1}/${this.currentImages.length})`;
        }

        // Show/hide navigation arrows
        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');
        
        if (prevBtn) {
            prevBtn.style.display = this.currentImages.length > 1 ? 'block' : 'none';
        }
        if (nextBtn) {
            nextBtn.style.display = this.currentImages.length > 1 ? 'block' : 'none';
        }
    }

    nextImage() {
        if (!this.currentImages || this.currentImages.length <= 1) return;
        
        this.currentImageIndex = (this.currentImageIndex + 1) % this.currentImages.length;
        this.displayLightboxImage();
    }

    previousImage() {
        if (!this.currentImages || this.currentImages.length <= 1) return;
        
        this.currentImageIndex = this.currentImageIndex === 0 ? 
            this.currentImages.length - 1 : this.currentImageIndex - 1;
        this.displayLightboxImage();
    }
}

// Initialize and export global modal manager
export const modalManager = new ModalManager();
