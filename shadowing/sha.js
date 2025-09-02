//--------------------------------------DOM--------------------------------------------------
// Funcionalidad del menú hamburguesa
// ===== FUNCIONALIDAD DEL MENÚ HAMBURGUESA =====

// Esperar a que el DOM (Document Object Model) esté completamente cargado
// Esto asegura que todos los elementos HTML existan antes de que JavaScript intente acceder a ellos
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. OBTENER ELEMENTOS DEL DOM =====
    // document.getElementById() busca un elemento por su ID único (como un DNI)
    const navToggle = document.getElementById('navToggle'); // Botón hamburguesa
    const navMenu = document.getElementById('navMenu');     // Menú desplegable
    
    // ===== 2. AGREGAR EVENT LISTENER AL BOTÓN =====
    // addEventListener() "escucha" eventos como clics, teclas, etc.
    // 'click' es el tipo de evento que queremos escuchar8
    navToggle.addEventListener('click', function(event) {
        // event.stopPropagation() evita que el evento se propague a otros elementos
        event.stopPropagation(); // Importante: evita que el clic se propague y cierre el menú inmediatamente

        // ===== 3. ALTERNAR CLASES (INTERRUPTOR) =====
        // classList.toggle() es como un interruptor de luz:
        // - Si la clase existe: la remueve
        // - Si la clase no existe: la añade
        navMenu.classList.toggle('active');    // Activa/desactiva el menú
        navToggle.classList.toggle('active');  // Activa/desactiva la animación del botón
        
        // ===== 4. ACTUALIZAR ACCESIBILIDAD =====
        // setAttribute() cambia atributos HTML
        // aria-expanded es para accesibilidad (lectores de pantalla)
        const isExpanded = navMenu.classList.contains('active'); // true o false
        navToggle.setAttribute('aria-expanded', isExpanded); // 'true' o 'false'
    });
    
    // ===== 5. CERRAR MENÚ AL HACER CLIC EN UN LINK =====
    // document.querySelectorAll() busca todos los elementos que coincidan con el selector
    // '.nav-link' selecciona todos los elementos con clase "nav-link"
    const navLinks = document.querySelectorAll('.nav-link');
    
    // forEach() ejecuta una función para cada elemento del array
    navLinks.forEach(link => {
        // Agregar event listener a cada link individualmente
        link.addEventListener('click', function() {
            // ===== 6. REMOVER CLASES AL HACER CLIC =====
            // classList.remove() elimina clases específicas
            navMenu.classList.remove('active');    // Oculta el menú
            navToggle.classList.remove('active');  // Quita animación del botón
            
            // Actualizar accesibilidad
            navToggle.setAttribute('aria-expanded', 'false'); // Menú cerrado
        });

    });
    
    // ===== 7. CERRAR MENÚ AL HACER CLIC FUERA =====
    // Escuchar clics en cualquier parte del documento
    document.addEventListener('click', function(event) {
        // event.target es el elemento que recibió el clic
        // closest() busca el ancestro más cercano que coincida con el selector
        // ! significa "NO" - si NO está dentro del contenedor de navegación
        if (!event.target.closest('.nav-container') && 
            navMenu.classList.contains('active')) { // Y si el menú está abierto
            
            // ===== 8. CERRAR EL MENÚ =====
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // ===== 9. PREVENIR CIERRE AL HACER CLIC DENTRO DEL MENÚ =====
    // Cuando se hace clic dentro del menú, evitar que se propague y cierre
    navMenu.addEventListener('click', function(event) {
        event.stopPropagation(); // Detiene la propagación del evento
    });
    
    // ===== 10. FUNCIÓN ADICIONAL: CERRAR CON TECLA ESC =====
    document.addEventListener('keydown', function(event) {
        // event.key contiene la tecla presionada
        // 'Escape' es la tecla ESC
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});
    