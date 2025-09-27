// Multi-language support
const translations = {
    en: {
        'hero-title': 'Discover the Magic of Africa',
        'hero-subtitle': 'Experience authentic adventures with verified service providers and transparent pricing',
        'explore-now': 'Explore Now',
        'watch-video': 'Watch Video',
        'destinations-title': 'Explore African Destinations',
        'destinations-subtitle': 'From the Serengeti to the Sahara, discover the continent\'s most breathtaking locations',
        'serengeti-title': 'Serengeti National Park',
        'serengeti-desc': 'Witness the Great Migration and spot the Big 5 in Tanzania\'s most famous national park.',
        'victoria-falls-title': 'Victoria Falls',
        'victoria-falls-desc': 'Experience the power of one of the world\'s largest waterfalls on the Zambia-Zimbabwe border.',
        'cape-town-title': 'Cape Town',
        'cape-town-desc': 'Discover South Africa\'s Mother City with its stunning coastline and vibrant culture.',
        'learn-more': 'Learn More',
        'price-comparison-title': 'Transparent Price Comparison',
        'price-comparison-subtitle': 'Compare prices across verified providers with no hidden fees',
        'hotels': 'Hotels',
        'tours': 'Tours',
        'transport': 'Transport',
        'verified': 'Verified',
        'breakfast-included': 'Breakfast included',
        'safari-tours': 'Safari tours included',
        'wifi': 'Free WiFi',
        'falls-view': 'Falls view',
        'ocean-view': 'Ocean view',
        'book-now': 'Book Now',
        'secure-booking-title': 'Secure Booking System',
        'secure-booking-subtitle': 'Book with confidence using our secure payment system',
        'accommodation': 'Accommodation',
        'chauffeur': 'Chauffeur',
        'destination': 'Destination',
        'select-destination': 'Select Destination',
        'check-in': 'Check-in',
        'check-out': 'Check-out',
        'guests': 'Guests',
        'rooms': 'Rooms',
        'search-availability': 'Search Availability',
        'verified-providers-title': 'Verified Service Providers',
        'verified-providers-subtitle': 'All our partners are thoroughly vetted to ensure quality and prevent scams',
        'safari-adventures-desc': 'Specialized in luxury safari experiences across East Africa',
        'award-winning': 'Award Winning',
        'african-tours-desc': 'Comprehensive tour packages covering Southern Africa',
        'certified': 'Certified',
        'luxury-transport-desc': 'Premium chauffeur services across major African cities',
        'premium': 'Premium',
        'reviews-title': 'What Our Travelers Say',
        'reviews-subtitle': 'Real experiences from verified travelers',
        'sarah-review': '"The Serengeti safari exceeded all expectations. Our guide was knowledgeable and the accommodation was luxurious. Highly recommend!"',
        'michael-review': '"Victoria Falls was absolutely breathtaking. The booking process was smooth and the service was impeccable throughout our stay."',
        'emma-review': '"Cape Town was magical! The city tour and wine tasting experience were highlights of our African adventure."',
        'verified-review': 'Verified',
        'contact-title': 'Get in Touch',
        'contact-subtitle': 'Have questions? We\'re here to help make your African adventure unforgettable.',
        'phone': 'Phone',
        'email': 'Email',
        'office': 'Office',
        'select-inquiry': 'Select Inquiry Type',
        'booking-inquiry': 'Booking Inquiry',
        'support': 'Support',
        'partnership': 'Partnership',
        'send-message': 'Send Message',
        'footer-desc': 'Your gateway to authentic African experiences with verified service providers and transparent pricing.',
        'quick-links': 'Quick Links',
        'destinations': 'Destinations',
        'help-center': 'Help Center',
        'faq': 'FAQ',
        'terms': 'Terms of Service',
        'privacy': 'Privacy Policy',
        'newsletter': 'Newsletter',
        'newsletter-desc': 'Subscribe for the latest African travel deals and updates.',
        'subscribe': 'Subscribe'
    },
    fr: {
        'hero-title': 'Découvrez la Magie de l\'Afrique',
        'hero-subtitle': 'Vivez des aventures authentiques avec des prestataires vérifiés et des prix transparents',
        'explore-now': 'Explorer Maintenant',
        'watch-video': 'Regarder la Vidéo',
        'destinations-title': 'Explorez les Destinations Africaines',
        'destinations-subtitle': 'Du Serengeti au Sahara, découvrez les endroits les plus époustouflants du continent',
        'serengeti-title': 'Parc National du Serengeti',
        'serengeti-desc': 'Assistez à la Grande Migration et repérez les Big 5 dans le parc national le plus célèbre de Tanzanie.',
        'victoria-falls-title': 'Chutes Victoria',
        'victoria-falls-desc': 'Découvrez la puissance de l\'une des plus grandes chutes d\'eau du monde à la frontière Zambie-Zimbabwe.',
        'cape-town-title': 'Le Cap',
        'cape-town-desc': 'Découvrez la ville mère de l\'Afrique du Sud avec sa côte magnifique et sa culture vibrante.',
        'learn-more': 'En Savoir Plus',
        'price-comparison-title': 'Comparaison de Prix Transparente',
        'price-comparison-subtitle': 'Comparez les prix entre les prestataires vérifiés sans frais cachés',
        'hotels': 'Hôtels',
        'tours': 'Tours',
        'transport': 'Transport',
        'verified': 'Vérifié',
        'breakfast-included': 'Petit-déjeuner inclus',
        'safari-tours': 'Tours safari inclus',
        'wifi': 'WiFi gratuit',
        'falls-view': 'Vue sur les chutes',
        'ocean-view': 'Vue sur l\'océan',
        'book-now': 'Réserver Maintenant',
        'secure-booking-title': 'Système de Réservation Sécurisé',
        'secure-booking-subtitle': 'Réservez en toute confiance avec notre système de paiement sécurisé',
        'accommodation': 'Hébergement',
        'chauffeur': 'Chauffeur',
        'destination': 'Destination',
        'select-destination': 'Sélectionner une Destination',
        'check-in': 'Arrivée',
        'check-out': 'Départ',
        'guests': 'Invités',
        'rooms': 'Chambres',
        'search-availability': 'Rechercher la Disponibilité',
        'verified-providers-title': 'Prestataires de Services Vérifiés',
        'verified-providers-subtitle': 'Tous nos partenaires sont soigneusement vérifiés pour garantir la qualité et prévenir les arnaques',
        'safari-adventures-desc': 'Spécialisé dans les expériences safari de luxe en Afrique de l\'Est',
        'award-winning': 'Primé',
        'african-tours-desc': 'Forfaits touristiques complets couvrant l\'Afrique australe',
        'certified': 'Certifié',
        'luxury-transport-desc': 'Services de chauffeur premium dans les principales villes africaines',
        'premium': 'Premium',
        'reviews-title': 'Ce Que Disent Nos Voyageurs',
        'reviews-subtitle': 'Expériences réelles de voyageurs vérifiés',
        'sarah-review': '"Le safari du Serengeti a dépassé toutes les attentes. Notre guide était compétent et l\'hébergement était luxueux. Je recommande vivement!"',
        'michael-review': '"Les chutes Victoria étaient absolument époustouflantes. Le processus de réservation était fluide et le service était impeccable tout au long de notre séjour."',
        'emma-review': '"Le Cap était magique! La visite de la ville et l\'expérience de dégustation de vin ont été les points forts de notre aventure africaine."',
        'verified-review': 'Vérifié',
        'contact-title': 'Contactez-Nous',
        'contact-subtitle': 'Vous avez des questions? Nous sommes là pour vous aider à rendre votre aventure africaine inoubliable.',
        'phone': 'Téléphone',
        'email': 'Email',
        'office': 'Bureau',
        'select-inquiry': 'Sélectionner le Type d\'Enquête',
        'booking-inquiry': 'Demande de Réservation',
        'support': 'Support',
        'partnership': 'Partenariat',
        'send-message': 'Envoyer le Message',
        'footer-desc': 'Votre passerelle vers des expériences africaines authentiques avec des prestataires vérifiés et des prix transparents.',
        'quick-links': 'Liens Rapides',
        'destinations': 'Destinations',
        'help-center': 'Centre d\'Aide',
        'faq': 'FAQ',
        'terms': 'Conditions d\'Utilisation',
        'privacy': 'Politique de Confidentialité',
        'newsletter': 'Newsletter',
        'newsletter-desc': 'Abonnez-vous pour les dernières offres de voyage africaines et mises à jour.',
        'subscribe': 'S\'abonner'
    },
    es: {
        'hero-title': 'Descubre la Magia de África',
        'hero-subtitle': 'Experimenta aventuras auténticas con proveedores verificados y precios transparentes',
        'explore-now': 'Explorar Ahora',
        'watch-video': 'Ver Video',
        'destinations-title': 'Explora Destinos Africanos',
        'destinations-subtitle': 'Desde el Serengeti hasta el Sahara, descubre las ubicaciones más impresionantes del continente',
        'serengeti-title': 'Parque Nacional del Serengeti',
        'serengeti-desc': 'Presencia la Gran Migración y avista los Big 5 en el parque nacional más famoso de Tanzania.',
        'victoria-falls-title': 'Cataratas Victoria',
        'victoria-falls-desc': 'Experimenta el poder de una de las cascadas más grandes del mundo en la frontera Zambia-Zimbabue.',
        'cape-town-title': 'Ciudad del Cabo',
        'cape-town-desc': 'Descubre la Ciudad Madre de Sudáfrica con su impresionante costa y cultura vibrante.',
        'learn-more': 'Saber Más',
        'price-comparison-title': 'Comparación de Precios Transparente',
        'price-comparison-subtitle': 'Compara precios entre proveedores verificados sin tarifas ocultas',
        'hotels': 'Hoteles',
        'tours': 'Tours',
        'transport': 'Transporte',
        'verified': 'Verificado',
        'breakfast-included': 'Desayuno incluido',
        'safari-tours': 'Tours safari incluidos',
        'wifi': 'WiFi gratuito',
        'falls-view': 'Vista a las cataratas',
        'ocean-view': 'Vista al océano',
        'book-now': 'Reservar Ahora',
        'secure-booking-title': 'Sistema de Reservas Seguro',
        'secure-booking-subtitle': 'Reserva con confianza usando nuestro sistema de pago seguro',
        'accommodation': 'Alojamiento',
        'chauffeur': 'Chófer',
        'destination': 'Destino',
        'select-destination': 'Seleccionar Destino',
        'check-in': 'Llegada',
        'check-out': 'Salida',
        'guests': 'Huéspedes',
        'rooms': 'Habitaciones',
        'search-availability': 'Buscar Disponibilidad',
        'verified-providers-title': 'Proveedores de Servicios Verificados',
        'verified-providers-subtitle': 'Todos nuestros socios están completamente verificados para garantizar calidad y prevenir estafas',
        'safari-adventures-desc': 'Especializado en experiencias de safari de lujo en África Oriental',
        'award-winning': 'Ganador de Premios',
        'african-tours-desc': 'Paquetes turísticos integrales que cubren África Austral',
        'certified': 'Certificado',
        'luxury-transport-desc': 'Servicios de chófer premium en las principales ciudades africanas',
        'premium': 'Premium',
        'reviews-title': 'Lo Que Dicen Nuestros Viajeros',
        'reviews-subtitle': 'Experiencias reales de viajeros verificados',
        'sarah-review': '"El safari del Serengeti superó todas las expectativas. Nuestro guía era conocedor y el alojamiento era lujoso. ¡Altamente recomendado!"',
        'michael-review': '"Las Cataratas Victoria fueron absolutamente impresionantes. El proceso de reserva fue fluido y el servicio fue impecable durante toda nuestra estancia."',
        'emma-review': '"Ciudad del Cabo fue mágica! El tour de la ciudad y la experiencia de degustación de vinos fueron los puntos destacados de nuestra aventura africana."',
        'verified-review': 'Verificado',
        'contact-title': 'Ponte en Contacto',
        'contact-subtitle': '¿Tienes preguntas? Estamos aquí para ayudarte a hacer tu aventura africana inolvidable.',
        'phone': 'Teléfono',
        'email': 'Email',
        'office': 'Oficina',
        'select-inquiry': 'Seleccionar Tipo de Consulta',
        'booking-inquiry': 'Consulta de Reserva',
        'support': 'Soporte',
        'partnership': 'Asociación',
        'send-message': 'Enviar Mensaje',
        'footer-desc': 'Tu puerta de entrada a experiencias africanas auténticas con proveedores verificados y precios transparentes.',
        'quick-links': 'Enlaces Rápidos',
        'destinations': 'Destinos',
        'help-center': 'Centro de Ayuda',
        'faq': 'Preguntas Frecuentes',
        'terms': 'Términos de Servicio',
        'privacy': 'Política de Privacidad',
        'newsletter': 'Boletín',
        'newsletter-desc': 'Suscríbete para las últimas ofertas de viaje africanas y actualizaciones.',
        'subscribe': 'Suscribirse'
    }
};

// DOM Elements
const languageSelect = document.getElementById('language-select');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const big5Animals = document.querySelectorAll('.animal');
const animalGuide = document.querySelector('.animal-guide');

// Current language
let currentLanguage = 'en';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeLanguageSupport();
    initializeBig5ScrollAnimation();
    initializeScrollAnimations();
    initializeFormHandlers();
    initializePriceComparison();
    initializeBookingForm();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
}

// Language support
function initializeLanguageSupport() {
    languageSelect.addEventListener('change', function() {
        currentLanguage = this.value;
        updateLanguage();
    });

    // Load saved language preference
    const savedLanguage = localStorage.getItem('travel-africa-language');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        languageSelect.value = savedLanguage;
        updateLanguage();
    }
}

function updateLanguage() {
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    // Update placeholder texts
    const placeholders = {
        'select-destination': 'Select Destination',
        'select-inquiry': 'Select Inquiry Type',
        'booking-inquiry': 'Booking Inquiry',
        'support': 'Support',
        'partnership': 'Partnership'
    };

    if (translations[currentLanguage]) {
        Object.keys(placeholders).forEach(key => {
            const elements = document.querySelectorAll(`[placeholder*="${placeholders[key]}"]`);
            elements.forEach(element => {
                if (translations[currentLanguage][key]) {
                    element.placeholder = translations[currentLanguage][key];
                }
            });
        });
    }

    // Save language preference
    localStorage.setItem('travel-africa-language', currentLanguage);
}

// Big 5 Scroll Animation System
function initializeBig5ScrollAnimation() {
    const pages = [
        { section: 'home', animal: 'lion' },
        { section: 'destinations', animal: 'elephant' },
        { section: 'tours', animal: 'buffalo' },
        { section: 'accommodation', animal: 'leopard' },
        { section: 'contact', animal: 'rhino' }
    ];

    let currentPage = 0;

    // Update animal guide based on scroll position
    function updateAnimalGuide() {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // Calculate which page we're on based on scroll position
        const pageProgress = scrollPosition / (documentHeight - windowHeight);
        const newPage = Math.floor(pageProgress * pages.length);
        
        if (newPage !== currentPage && newPage < pages.length) {
            currentPage = newPage;
            
            // Update animal guide
            const activeGuide = document.querySelector('.animal-guide.active');
            if (activeGuide) {
                activeGuide.classList.remove('active');
            }
            
            const newGuide = document.querySelector(`.animal-guide[data-page="${currentPage + 1}"]`);
            if (newGuide) {
                newGuide.classList.add('active');
            }

            // Show/hide Big 5 animals
            big5Animals.forEach(animal => {
                animal.classList.remove('active');
                const animalPage = parseInt(animal.getAttribute('data-page'));
                if (animalPage === currentPage + 1) {
                    animal.classList.add('active');
                }
            });
        }
    }

    // Throttled scroll handler
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(updateAnimalGuide, 100);
    });

    // Initial call
    updateAnimalGuide();
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.destination-card, .price-card, .provider-card, .review-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    document.querySelectorAll('.section-header').forEach(el => {
        el.classList.add('slide-in-left');
        observer.observe(el);
    });
}

// Form handlers
function initializeFormHandlers() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully!', 'success');
            this.reset();
        });
    }

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Successfully subscribed to newsletter!', 'success');
            this.reset();
        });
    }
}

// Price comparison functionality
function initializePriceComparison() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding panel
            const targetPanel = document.getElementById(`${targetTab}-panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Booking form functionality
function initializeBookingForm() {
    const formTabs = document.querySelectorAll('.form-tab');
    
    formTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetForm = this.getAttribute('data-form');
            
            // Remove active class from all tabs
            formTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update form based on selection
            updateBookingForm(targetForm);
        });
    });

    // Booking form submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Searching for availability...', 'info');
            
            // Simulate search
            setTimeout(() => {
                showNotification('Available options found! Check your email for details.', 'success');
            }, 2000);
        });
    }
}

function updateBookingForm(formType) {
    const form = document.getElementById('booking-form');
    if (!form) return;

    if (formType === 'chauffeur') {
        // Update form for chauffeur booking
        const checkInGroup = form.querySelector('input[type="date"]:first-of-type').parentElement;
        const checkOutGroup = form.querySelector('input[type="date"]:last-of-type').parentElement;
        
        checkInGroup.querySelector('label').textContent = 'Pick-up Date';
        checkOutGroup.querySelector('label').textContent = 'Drop-off Date';
        
        const guestsGroup = form.querySelector('select:first-of-type').parentElement;
        const roomsGroup = form.querySelector('select:last-of-type').parentElement;
        
        guestsGroup.querySelector('label').textContent = 'Passengers';
        roomsGroup.querySelector('label').textContent = 'Vehicle Type';
        
        // Update select options for vehicle type
        const vehicleSelect = roomsGroup.querySelector('select');
        vehicleSelect.innerHTML = `
            <option value="sedan">Sedan (1-4 passengers)</option>
            <option value="suv">SUV (1-6 passengers)</option>
            <option value="van">Van (1-8 passengers)</option>
            <option value="bus">Bus (1-20 passengers)</option>
        `;
    } else {
        // Reset to accommodation form
        const checkInGroup = form.querySelector('input[type="date"]:first-of-type').parentElement;
        const checkOutGroup = form.querySelector('input[type="date"]:last-of-type').parentElement;
        
        checkInGroup.querySelector('label').textContent = 'Check-in';
        checkOutGroup.querySelector('label').textContent = 'Check-out';
        
        const guestsGroup = form.querySelector('select:first-of-type').parentElement;
        const roomsGroup = form.querySelector('select:last-of-type').parentElement;
        
        guestsGroup.querySelector('label').textContent = 'Guests';
        roomsGroup.querySelector('label').textContent = 'Rooms';
        
        // Reset select options for rooms
        const roomsSelect = roomsGroup.querySelector('select');
        roomsSelect.innerHTML = `
            <option value="1">1 Room</option>
            <option value="2">2 Rooms</option>
            <option value="3">3 Rooms</option>
        `;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;
document.head.appendChild(notificationStyles);

// Lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initializeLazyLoading();

// Add loading states to buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function() {
        if (this.type === 'submit' || this.classList.contains('loading-btn')) {
            return;
        }
        
        const originalText = this.textContent;
        this.innerHTML = '<div class="loading"></div> Processing...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
        }, 2000);
    });
});

// Add smooth reveal animation for sections
function revealSections() {
    const sections = document.querySelectorAll('section');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(section);
    });
}

// Initialize section reveals
revealSections();

// Add CSS for section reveals
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(revealStyles);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(function() {
    // Any scroll-based functionality can be added here
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Add focus management for accessibility
document.querySelectorAll('button, a, input, select, textarea').forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--primary-color)';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

console.log('Travel Africa website loaded successfully! 🦁🐘🦏🐆🐃');