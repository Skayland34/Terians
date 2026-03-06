 const typedTextElement = document.getElementById('typed-text');
    if (typedTextElement) {
        // La librería Typed.js debe estar cargada en el HTML
        new Typed('#typed-text', {
            strings: ['despiertan tus instintos.', 'liberan tu naturaleza.', 'conectan con tu lado salvaje.'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            smartBackspace: true,
        });
    }