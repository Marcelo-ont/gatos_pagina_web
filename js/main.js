document.addEventListener('DOMContentLoaded', function() {
    // Función para actualizar el enlace activo
    function updateActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav__link');
        
        navLinks.forEach(link => {
            // Remover clase 'active' de todos los enlaces
            link.classList.remove('active');
            
            // Verificar si el enlace coincide con la página actual
            const linkHref = link.getAttribute('href');
            const linkPage = linkHref.split('/').pop().split('#')[0];
            
            if ((currentPage === 'index.html' && linkHref === 'index.html') || 
                (currentPage === 'juego.html' && linkHref.startsWith('juego.html'))) {
                link.classList.add('active');
            }
        });
        
        // Manejar el desplazamiento suave para los enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                // Solo si es un enlace interno (no un enlace a otra página)
                if (targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        // Actualizar la URL sin recargar la página
                        history.pushState(null, '', targetId);
                        
                        // Desplazamiento suave
                        window.scrollTo({
                            top: targetElement.offsetTop - 80, // Ajuste para el header fijo
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
    
    // Actualizar enlace activo al cargar la página
    updateActiveLink();
    
    // Actualizar enlace activo al navegar con los botones de atrás/adelante
    window.addEventListener('popstate', updateActiveLink);
    
    // Manejar el envío del formulario
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Aquí puedes agregar la lógica para manejar el envío del formulario
            alert('¡Gracias por tu interés! Pronto nos pondremos en contacto contigo.');
            form.reset();
        });
    });
});
