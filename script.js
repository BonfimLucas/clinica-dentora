AOS.init();

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const opened = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(opened));
      menuToggle.textContent = opened ? '×' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
    document.getElementById('contactForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const message = [
        'Olá! Gostaria de solicitar um contato.',
        `Nome: ${data.get('name')}`,
        `WhatsApp: ${data.get('phone')}`,
        `E-mail: ${data.get('email') || 'Não informado'}`,
        `Interesse: ${data.get('service') || 'Não informado'}`,
        `Mensagem: ${data.get('message') || 'Não informada'}`
      ].join('\n');
      const phoneNumber = '5511000000000';
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });


function initScrollTyping() {
    // Verifica se as bibliotecas foram carregadas
    if (!window.gsap || !window.ScrollTrigger || !window.SplitType) {
        console.error("GSAP, ScrollTrigger ou SplitType não encontrados.");
        return;
    }

    // Registra o plugin
    gsap.registerPlugin(ScrollTrigger);

    // Seleciona os elementos que terão efeito de digitação
    const elements = document.querySelectorAll("[data-typewriter]");

    elements.forEach((element) => {

        // Guarda o texto original para acessibilidade
        const originalText = element.textContent.trim();
        element.setAttribute("aria-label", originalText);

        // Divide o texto em caracteres
        const split = new SplitType(element, {
            types: "chars",
            tagName: "span"
        });

        // Mantém os caracteres individuais acessíveis visualmente
        split.chars.forEach((char) => {
            char.setAttribute("aria-hidden", "true");
        });

        // Estado inicial
        gsap.set(split.chars, {
            opacity: 0.12,
            y: 8
        });

        // Anima conforme o scroll
        gsap.to(split.chars, {
            opacity: 1,
            y: 0,
            stagger: 0.025,
            ease: "none",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                end: "bottom 45%",
                scrub: 1
            }
        });
    });

    // Atualiza os cálculos de posição
    ScrollTrigger.refresh();
}

// Inicializa quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
    initScrollTyping();
});