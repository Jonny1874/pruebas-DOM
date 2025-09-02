
 
//=========================================DOMD MACHINGS===========================================
class bandingManchin {
    constructor(DT1, DT2, DT3, DT4) {
        this.DT1 = Number(DT1);
        this.DT2 = Number(DT2);
        this.DT3 = Number(DT3);
        this.DT4 = Number(DT4); 
    }

    getProduct() {
        let productSelected = prompt("You select product: MA-558 please confirm with 'ok'");
        if (productSelected == "ok") {
            alert("Product added to your cart shopping");
            return true; // ✅ Confirmación exitosa
        } else {
            alert("Have a good day. Please reconsider your purchase");
            return false; // ✅ Confirmación cancelada
        }
    }

    miInfo() {
        // ✅ Este método ahora muestra PROMPT directamente
        let money = Number(prompt("Enter the amount of money you have:"));
        
        if (money >= this.DT1) {
            prompt("Congratulations!", `You have enough money ($${money}) to get this product with the price of $${this.DT1}`);
        } else {
            prompt("Sorry", `You need $${this.DT1 - money} more to get this item. Current money: $${money}`);
        }
    }

     miInfo2() {
        // ✅ Este método ahora muestra PROMPT directamente
        let money = Number(prompt("Enter the amount of money you have:"));
        
        if (money >= this.DT2) {
            prompt("Congratulations!", `You have enough money ($${money}) to get this product with the price of $${this.DT2}`);
        } else {
            prompt("Sorry", `You need $${this.DT2 - money} more to get this item. Current money: $${money}`);
        }
    }

    miInfo3() {
        // ✅ Este método ahora muestra PROMPT directamente
        let money = Number(prompt("Enter the amount of money you have:"));
        
        if (money >= this.DT3) {
            prompt("Congratulations!", `You have enough money ($${money}) to get this product with the price of $${this.DT3}`);
        } else {
            prompt("Sorry", `You need $${this.DT3 - money} more to get this item. Current money: $${money}`);
        }
    }

 miInfo4() {
        // ✅ Este método ahora muestra PROMPT directamente
        let money = Number(prompt("Enter the amount of money you have:"));
        
        if (money >= this.DT4) {
            prompt("Congratulations!", `You have enough money ($${money}) to get this product with the price of $${this.DT4}`);
        } else {
            prompt("Sorry", `You need $${this.DT4 - money} more to get this item. Current money: $${money}`);
        }
    }


}

// Objeto global
let productsPrice = new bandingManchin("7000", "9000", "13000", "15000");
//============================Event 1st Element======================================================================
// Event listener
// Opción 2: Si están dentro de .machings
document.querySelector('.machings').addEventListener('click', (e)=> {
     if (e.target.classList.contains('option1')) {
        const confirmed = productsPrice.getProduct();
        if (confirmed) productsPrice.miInfo();
    }
    else if (e.target.classList.contains('option2')) {
        const confirmed2 = productsPrice.getProduct();
        if (confirmed2) productsPrice.miInfo2();
    }
    else if (e.target.classList.contains('option3')) {
        const confirmed3 = productsPrice.getProduct();
        if (confirmed3) productsPrice.miInfo3();
    } 

    else if(e.target.classList.contains('option4')){
        const confirmed4 = productsPrice.getProduct();
        if(confirmed4) productsPrice.miInfo4();
    }
});



 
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

// ===== GLOSARIO DE TÉRMINOS =====
/*
 * DOM (Document Object Model): Representación en árbol de la página web
 * element: Cualquier etiqueta HTML (div, button, etc.)
 * event: Acción del usuario (clic, tecla, etc.)
 * event listener: "Oído" que espera eventos
 * classList: Colección de clases CSS de un elemento
 * toggle(): Alternar (prender/apagar) una clase
 * contains(): Verificar si existe una clase
 * remove(): Remover una clase específica
 * querySelectorAll(): Buscar múltiples elementos
 * forEach(): Ejecutar función para cada elemento de un array
 * closest(): Buscar ancestro más cercano que coincida
 * stopPropagation(): Detener la propagación del evento
 * setAttribute(): Cambiar atributos HTML
 */