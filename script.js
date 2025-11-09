// ==================== MODO OSCURO ====================

/**
 * Inicializa el modo oscuro y carga la preferencia guardada del usuario
 */
function inicializarModoOscuro() {
    const btnTema = document.getElementById('btnTema');
    const body = document.body;

    // Cargar preferencia guardada en localStorage
    const modoOscuroGuardado = localStorage.getItem('modoOscuro') === 'true';
    
    if (modoOscuroGuardado) {
        body.classList.add('modo-oscuro');
        btnTema.textContent = '☀️';
    }

    // Event listener para cambiar el tema
    btnTema.addEventListener('click', () => {
        body.classList.toggle('modo-oscuro');
        const esModoOscuro = body.classList.contains('modo-oscuro');
        
        // Cambiar el ícono del botón
        btnTema.textContent = esModoOscuro ? '☀️' : '🌙';
        
        // Guardar preferencia en localStorage
        localStorage.setItem('modoOscuro', esModoOscuro);
    });
}

// ==================== TOGGLE DE SECCIONES ====================

/**
 * Función para mostrar/ocultar secciones (acordeón)
 * @param {string} id - ID de la sección a alternar
 */
function toggleSeccion(id) {
    const contenido = document.getElementById(id);
    const icono = document.getElementById('icon-' + id);
    
    // Alternar clase 'abierto' en el contenido
    contenido.classList.toggle('abierto');
    
    // Rotar el ícono
    icono.classList.toggle('rotado');
    
    // Guardar el estado actual de las secciones
    guardarEstadoSecciones();
}

/**
 * Guarda el estado de las secciones abiertas en localStorage
 */
function guardarEstadoSecciones() {
    const secciones = ['perfil', 'educacion', 'experiencia', 'habilidades', 'enlaces'];
    const seccionesAbiertas = [];
    
    // Verificar qué secciones están abiertas
    secciones.forEach(id => {
        const contenido = document.getElementById(id);
        if (contenido && contenido.classList.contains('abierto')) {
            seccionesAbiertas.push(id);
        }
    });
    
    // Guardar en localStorage
    localStorage.setItem('seccionesAbiertas', JSON.stringify(seccionesAbiertas));
}

/**
 * Carga el estado guardado de las secciones
 */
function cargarEstadoSecciones() {
    const seccionesGuardadas = localStorage.getItem('seccionesAbiertas');
    let seccionesAbiertas;
    
    if (seccionesGuardadas) {
        // Si hay secciones guardadas, usarlas
        seccionesAbiertas = JSON.parse(seccionesGuardadas);
    } else {
        // Si no hay secciones guardadas, abrir todas por defecto
        seccionesAbiertas = ['perfil', 'educacion', 'experiencia', 'habilidades', 'enlaces'];
    }
    
    // Abrir las secciones correspondientes
    seccionesAbiertas.forEach(id => {
        const contenido = document.getElementById(id);
        const icono = document.getElementById('icon-' + id);
        
        if (contenido && icono) {
            contenido.classList.add('abierto');
            icono.classList.add('rotado');
        }
    });
}

// ==================== EFECTOS EN HABILIDADES ====================

/**
 * Agrega efectos interactivos a las habilidades
 */
function inicializarEfectosHabilidades() {
    const habilidades = document.querySelectorAll('.habilidad');
    
    habilidades.forEach(habilidad => {
        // Efecto al pasar el mouse
        habilidad.addEventListener('mouseenter', function() {
            this.style.fontWeight = 'bold';
        });
        
        habilidad.addEventListener('mouseleave', function() {
            this.style.fontWeight = 'normal';
        });
    });
}

// ==================== INICIALIZACIÓN ====================

/**
 * Función principal que se ejecuta cuando el DOM está listo
 */
window.addEventListener('load', () => {
    // Inicializar modo oscuro
    inicializarModoOscuro();
    
    // Cargar estado de secciones
    cargarEstadoSecciones();
    
    // Inicializar efectos en habilidades
    inicializarEfectosHabilidades();
    
});