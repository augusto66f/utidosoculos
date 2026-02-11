// ==================== CONFIGURAÇÕES ====================
const CONFIG = {
    whatsappNumber: "5564999999999", // TROQUE PELO SEU NÚMERO (código país + DDD + número)
    defaultMessage: "Olá! Vim pelo site e gostaria de mais informações."
};


// ==================== FUNÇÕES WHATSAPP ====================
function abrirWhatsApp(mensagem) {
    const numero = CONFIG.whatsappNumber;
    const mensagemFormatada = encodeURIComponent(mensagem);
    const url = `https://wa.me/${numero}?text=${mensagemFormatada}`;
    window.open(url, "_blank");
}

function inicializarBotoesWhatsApp() {
    // Todos os botões com classe .btn-whats
    const botoes = document.querySelectorAll(".btn-whats");
    
    botoes.forEach(botao => {
        botao.addEventListener("click", function() {
            const mensagem = this.dataset.msg || CONFIG.defaultMessage;
            abrirWhatsApp(mensagem);
        });
    });
    
    // Botão flutuante
    const botaoFlutuante = document.getElementById("whatsFloat");
    if (botaoFlutuante) {
        botaoFlutuante.addEventListener("click", function() {
            abrirWhatsApp("Olá! Gostaria de atendimento personalizado.");
        });
    }
    
    // Botão do header
    const botaoTopo = document.getElementById("whatsTop");
    if (botaoTopo) {
        botaoTopo.addEventListener("click", function(e) {
            e.preventDefault();
            abrirWhatsApp("Olá! Vim pelo site e quero falar com um especialista.");
        });
    }
}


// ==================== SCROLL SUAVE ====================
function inicializarScrollSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            // Se não for o botão do WhatsApp
            if (!this.id.includes("whats")) {
                e.preventDefault();
                const targetId = this.getAttribute("href");
                
                if (targetId === "#") return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector(".header").offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });
    
    // Scroll indicator
    const scrollIndicator = document.querySelector(".scroll-indicator");
    if (scrollIndicator) {
        scrollIndicator.addEventListener("click", function() {
            const produtos = document.getElementById("produtos");
            if (produtos) {
                produtos.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
}


// ==================== ANIMAÇÕES AO SCROLL ====================
function inicializarAnimacoesScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    const elementosAnimar = document.querySelectorAll(".card, .beneficio-card, .info-item");
    
    elementosAnimar.forEach(elemento => {
        elemento.style.opacity = "0";
        elemento.style.transform = "translateY(30px)";
        elemento.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(elemento);
    });
}


// ==================== HEADER SCROLL ====================
function inicializarHeaderScroll() {
    const header = document.querySelector(".header");
    let lastScroll = 0;
    
    window.addEventListener("scroll", function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
            header.style.padding = "0.7rem 5%";
        } else {
            header.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
            header.style.padding = "1rem 5%";
        }
        
        // Esconder header ao rolar para baixo, mostrar ao rolar para cima
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = "translateY(-100%)";
        } else {
            header.style.transform = "translateY(0)";
        }
        
        lastScroll = currentScroll;
    });
}


// ==================== CONTADOR DE CARDS ====================
function adicionarContadorCards() {
    const cards = document.querySelectorAll(".card");
    
    cards.forEach((card, index) => {
        // Delay progressivo nas animações
        card.style.animationDelay = `${index * 0.1}s`;
    });
}


// ==================== LAZY LOADING DE IMAGENS ====================
function inicializarLazyLoading() {
    const imagens = document.querySelectorAll("img[data-src]");
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
                observer.unobserve(img);
            }
        });
    });
    
    imagens.forEach(img => imageObserver.observe(img));
}


// ==================== EFEITO PARALLAX SUAVE ====================
function inicializarParallax() {
    const hero = document.querySelector(".hero");
    
    if (hero) {
        window.addEventListener("scroll", function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        });
    }
}


// ==================== PREVENÇÃO DE MÚLTIPLOS CLIQUES ====================
function prevenirMultiplosCliques() {
    const botoes = document.querySelectorAll("button, .btn-whats, .whats-float");
    
    botoes.forEach(botao => {
        botao.addEventListener("click", function() {
            if (this.classList.contains("processando")) {
                return false;
            }
            
            this.classList.add("processando");
            
            setTimeout(() => {
                this.classList.remove("processando");
            }, 2000);
        });
    });
}


// ==================== ANALYTICS E TRACKING (OPCIONAL) ====================
function trackEvent(categoria, acao, rotulo) {
    // Integração com Google Analytics ou similar
    console.log(`Track Event: ${categoria} - ${acao} - ${rotulo}`);
    
    // Exemplo de implementação:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', acao, {
    //         'event_category': categoria,
    //         'event_label': rotulo
    //     });
    // }
}

// Track clicks nos botões WhatsApp
function trackWhatsAppClicks() {
    const botoesWhats = document.querySelectorAll(".btn-whats, #whatsFloat, #whatsTop");
    
    botoesWhats.forEach(botao => {
        botao.addEventListener("click", function() {
            const mensagem = this.dataset.msg || "Click genérico";
            trackEvent("WhatsApp", "Click", mensagem);
        });
    });
}


// ==================== MENU MOBILE ====================
function inicializarMenuMobile() {
    // Se você quiser adicionar um menu hambúrguer no futuro
    const navLinks = document.querySelector(".nav-links");
    
    if (window.innerWidth <= 768 && navLinks) {
        // Lógica para menu mobile
        console.log("Menu mobile ativado");
    }
}


// ==================== INICIALIZAÇÃO ====================
document.addEventListener("DOMContentLoaded", function() {
    console.log("🚀 UTI dos Óculos - Site carregado com sucesso!");
    
    // Inicializar todas as funcionalidades
    inicializarBotoesWhatsApp();
    inicializarScrollSuave();
    inicializarAnimacoesScroll();
    inicializarHeaderScroll();
    adicionarContadorCards();
    inicializarLazyLoading();
    inicializarParallax();
    prevenirMultiplosCliques();
    trackWhatsAppClicks();
    inicializarMenuMobile();
    
    // Log de performance
    window.addEventListener("load", function() {
        const loadTime = performance.now();
        console.log(`⚡ Tempo de carregamento: ${loadTime.toFixed(2)}ms`);
    });
});


// ==================== TRATAMENTO DE ERROS ====================
window.addEventListener("error", function(e) {
    console.error("Erro detectado:", e.message);
    // Aqui você pode enviar erros para um serviço de monitoramento
});


// ==================== DETECÇÃO DE DISPOSITIVO ====================
function detectarDispositivo() {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /mobile|android|iphone|ipad|ipod/.test(userAgent);
    
    if (isMobile) {
        document.body.classList.add("mobile");
        console.log("📱 Dispositivo móvel detectado");
    } else {
        document.body.classList.add("desktop");
        console.log("💻 Desktop detectado");
    }
}

detectarDispositivo();


// ==================== EASTER EGG (OPCIONAL) ====================
let clickCount = 0;
const logo = document.querySelector(".logo");

if (logo) {
    logo.addEventListener("click", function() {
        clickCount++;
        
        if (clickCount === 5) {
            console.log("🎉 Easter egg ativado! Você é curioso!");
            this.style.transform = "rotate(360deg)";
            setTimeout(() => {
                this.style.transform = "rotate(0deg)";
            }, 500);
            clickCount = 0;
        }
    });
}


// ==================== EXPORTAR FUNÇÕES (SE NECESSÁRIO) ====================
window.UTIOculos = {
    abrirWhatsApp,
    trackEvent
};