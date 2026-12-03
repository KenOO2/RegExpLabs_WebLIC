// js/main.js

document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('header');
    const btnVolverArriba = document.getElementById('btnVolverArriba');
    const SCROLL_MINIMO = 300; // píxeles que hay que bajar para mostrar el botón

    // 1. Ajustar el espacio superior al alto real del header fijo
    function ajustarHeader() {
        document.body.style.paddingTop = header.offsetHeight + 'px';
    }

    // 2. Mostrar u ocultar el botón según el scroll
    function controlarBoton() {
        btnVolverArriba.style.display = window.scrollY > SCROLL_MINIMO ? 'flex' : 'none';
    }

    // 3. Volver al inicio con desplazamiento suave
    btnVolverArriba.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('resize', ajustarHeader);
    window.addEventListener('load', ajustarHeader);
    window.addEventListener('scroll', controlarBoton);

    ajustarHeader();
    controlarBoton();
});