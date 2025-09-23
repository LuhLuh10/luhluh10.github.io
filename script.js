// JavaScript para funcionalidade básica do formulário
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigada por entrar em contato! Retornarei em breve.');
            this.reset();
        });

        // Efeito de destaque na navegação ao rolar a página
        window.addEventListener('scroll', function() {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('nav ul li a');
            
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });