// ========================================
// INICIALIZAÇÃO
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        offset: 100,
        once: true,
        easing: 'ease-out-cubic'
    });

    // Inicializar funcionalidades
    initNavigation();
    initScrollEffects();
    initFAQ();
    initSmoothScroll();
    initVideoControls();
    updateWhatsAppLinks();
});

// ========================================
// NAVEGAÇÃO MOBILE
// ========================================
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu mobile
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevenir scroll do body quando menu está aberto
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(event) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(event.target) && 
            !navToggle.contains(event.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ========================================
// EFEITOS DE SCROLL
// ========================================
function initScrollEffects() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Adicionar sombra ao header quando rolar
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Ocultar/mostrar header ao rolar (opcional)
        // if (currentScroll > lastScroll && currentScroll > 500) {
        //     header.style.transform = 'translateY(-100%)';
        // } else {
        //     header.style.transform = 'translateY(0)';
        // }

        lastScroll = currentScroll;
    });

    // Adicionar classe aos elementos quando entram na viewport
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

    // Observar elementos que devem animar
    const animatedElements = document.querySelectorAll('.module-card, .benefit-card, .testimonial-card');
    animatedElements.forEach(el => observer.observe(el));
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar links vazios ou apenas com #
            if (!href || href === '#') return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// FAQ ACCORDION
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Fechar outros itens
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle item atual
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// CONTROLES DE VÍDEO
// ========================================
function initVideoControls() {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        // Pausar outros vídeos quando um começar a tocar
        video.addEventListener('play', function() {
            videos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });

        // Lazy loading de vídeos
        if ('IntersectionObserver' in window) {
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const video = entry.target;
                        if (video.dataset.src) {
                            video.src = video.dataset.src;
                            video.load();
                            videoObserver.unobserve(video);
                        }
                    }
                });
            });

            videoObserver.observe(video);
        }
    });
}

// ========================================
// ATUALIZAR LINKS WHATSAPP
// ========================================
function updateWhatsAppLinks() {
    // Você pode personalizar o número de WhatsApp aqui
    const whatsappNumber = '5511999999999'; // Formato: código país + DDD + número
    
    // Atualizar todos os links do WhatsApp
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        const currentHref = link.getAttribute('href');
        // Manter a mensagem existente, apenas atualizar o número se necessário
        if (currentHref.includes('wa.me/')) {
            // Link já está formatado corretamente
            console.log('Links do WhatsApp configurados');
        }
    });
}

// ========================================
// CONTADOR DE VISITANTES (Simulado)
// ========================================
function updateVisitorCount() {
    const urgencyBox = document.querySelector('.urgency-box span strong');
    
    if (urgencyBox) {
        // Simular contagem de visitantes (entre 15 e 35)
        const minVisitors = 15;
        const maxVisitors = 35;
        const randomCount = Math.floor(Math.random() * (maxVisitors - minVisitors + 1)) + minVisitors;
        
        urgencyBox.textContent = randomCount + ' pessoas';
        
        // Atualizar a cada 30 segundos
        setInterval(() => {
            const newCount = Math.floor(Math.random() * (maxVisitors - minVisitors + 1)) + minVisitors;
            urgencyBox.textContent = newCount + ' pessoas';
        }, 30000);
    }
}

// Iniciar contador após página carregar
window.addEventListener('load', updateVisitorCount);

// ========================================
// ANIMAÇÕES PERSONALIZADAS
// ========================================

// Animação de digitação para o título (opcional)
function typeWriterEffect(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========================================
// SCROLL PROGRESS BAR (opcional)
// ========================================
function createScrollProgressBar() {
    // Criar elemento da barra de progresso
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 4px;
        background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    // Atualizar largura da barra conforme scroll
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Descomentar para ativar a barra de progresso
// createScrollProgressBar();

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// ========================================
// PARALLAX EFFECT (opcional)
// ========================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ========================================
// PREVENIR CLIQUE DIREITO EM VÍDEOS (opcional)
// ========================================
function protectVideos() {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        video.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            return false;
        });
    });
}

// Descomentar para ativar proteção de vídeos
// protectVideos();

// ========================================
// TRACKING DE EVENTOS (Google Analytics, Facebook Pixel, etc)
// ========================================
function trackEvent(eventName, eventData = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
    
    console.log('Event tracked:', eventName, eventData);
}

// Rastrear cliques nos CTAs
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        const buttonHref = this.getAttribute('href');
        
        trackEvent('CTA_Click', {
            button_text: buttonText,
            button_url: buttonHref
        });
    });
});

// Rastrear visualização de seções importantes
function trackSectionViews() {
    const sections = document.querySelectorAll('section[id]');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                trackEvent('Section_View', {
                    section_name: sectionId
                });
                
                // Observar apenas uma vez
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => sectionObserver.observe(section));
}

// Iniciar tracking de seções
trackSectionViews();

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy loading de imagens
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores antigos
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// ========================================
// UTILITÁRIOS
// ========================================

// Debounce function para otimizar eventos de scroll/resize
function debounce(func, wait = 10) {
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

// Throttle function
function throttle(func, limit = 100) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Aplicar debounce aos eventos de scroll
const debouncedScroll = debounce(() => {
    console.log('Scroll event (debounced)');
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ========================================
// EASTER EGGS E DETALHES
// ========================================

// Confetti ao clicar no botão principal (opcional - requer library)
function celebrateClick() {
    // Implementar com biblioteca como canvas-confetti se desejar
    console.log('🎉 Celebration!');
}

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c🚀 Landing Page de Marketing Digital', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cDesenvolvido com ❤️ para máxima conversão', 'font-size: 14px; color: #666;');
console.log('%c⚠️ Atenção desenvolvedores: Proteja seu código!', 'font-size: 12px; color: #ec4899; font-weight: bold;');

// ========================================
// ERROR HANDLING
// ========================================
window.addEventListener('error', function(e) {
    console.error('Erro detectado:', e.error);
    // Aqui você pode enviar erros para um serviço de logging
});

// ========================================
// ACCESSIBILITY
// ========================================
function enhanceAccessibility() {
    // Adicionar atributos ARIA onde necessário
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent.trim());
        }
    });
    
    // Melhorar navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}

enhanceAccessibility();

// ========================================
// EXPORTAR FUNÇÕES (se necessário)
// ========================================
window.landingPageUtils = {
    trackEvent,
    debounce,
    throttle
};
