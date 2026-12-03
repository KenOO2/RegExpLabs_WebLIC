// Cada prueba: la expresión regular y los mensajes de resultado
        const pruebas = {
    1: { regex: /^\d{4}$/, ok: "Es un año válido de 4 dígitos.", error: "No cumple: deben ser exactamente 4 dígitos, sin letras ni espacios." },
    2: { regex: /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ]+$/, ok: "Contiene solo letras.", error: "No cumple: solo se permiten letras (sin números, espacios ni símbolos)." },
    3: { regex: /^[A-Z]{3}-\d{3}$/, ok: "El código tiene el formato correcto.", error: "No cumple: usa 3 letras MAYÚSCULAS, un guion y 3 números (ej. ABC-123)." },
    4: { regex: /^[267]\d{3}-?\d{4}$/, ok: "Es un número de teléfono válido.", error: "No cumple: deben ser 8 dígitos que empiecen con 2, 6 o 7 (guion opcional)." },
    5: { regex: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, ok: "Es un color hexadecimal válido.", error: "No cumple: usa # y luego 3 o 6 caracteres entre 0-9 y a-f (ni 4 ni 5)." },
    6: { regex: /^([01]\d|2[0-3]):[0-5]\d$/, ok: "Es una hora válida.", error: "No cumple: usa HH:MM con horas de 00 a 23 y minutos de 00 a 59." },
    7: { regex: /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/, ok: "Tiene el formato de fecha correcto.", error: "No cumple: usa dd/mm/aaaa con día 01-31 y mes 01-12 (ej. 02/12/2026)." },
    8: { regex: /^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/, ok: "Tiene la estructura de un correo válido.", error: "No cumple: debe ser nombre@dominio.extensión (ej. ana@correo.com)." },
    9: { regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/, ok: "Contraseña segura: cumple todos los requisitos.", error: "No cumple todos los requisitos." },
    10: { regex: /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/, ok: "Es una dirección IPv4 válida.", error: "No cumple: usa 4 números de 0 a 255 separados por puntos, sin ceros a la izquierda." },
};

        function mostrarResultado(num, valido, mensaje) {
            const entrada = document.getElementById('entrada' + num);
            const resultado = document.getElementById('resultado' + num);
            entrada.classList.remove('is-valid', 'is-invalid');
            entrada.classList.add(valido ? 'is-valid' : 'is-invalid');
            resultado.classList.remove('d-none', 'alert-success', 'alert-danger', 'alert-warning');
            resultado.classList.add(valido ? 'alert-success' : 'alert-danger');
            resultado.innerHTML = '<i class="bi ' + (valido ? 'bi-check-circle-fill' : 'bi-x-circle-fill') + '"></i> ' + mensaje;
        }

        // Mensaje detallado para la contraseña (prueba 9): indica qué requisito falta
        function detalleContrasena(texto) {
            const faltan = [];
            if (!/[a-z]/.test(texto)) faltan.push('una minúscula');
            if (!/[A-Z]/.test(texto)) faltan.push('una mayúscula');
            if (!/\d/.test(texto)) faltan.push('un número');
            if (!/[^\w\s]/.test(texto)) faltan.push('un símbolo');
            if (texto.length < 8) faltan.push('mínimo 8 caracteres');
            return faltan.length ? ' Te falta: ' + faltan.join(', ') + '.' : '';
        }

        function probar(num) {
            const entrada = document.getElementById('entrada' + num);
            const resultado = document.getElementById('resultado' + num);
            const texto = entrada.value;

            if (texto === '') {
                entrada.classList.remove('is-valid', 'is-invalid');
                resultado.classList.remove('d-none', 'alert-success', 'alert-danger');
                resultado.classList.add('alert-warning');
                resultado.innerHTML = '<i class="bi bi-exclamation-triangle-fill"></i> Escribe algo para poder probar.';
                return;
            }

            const prueba = pruebas[num];
            const valido = prueba.regex.test(texto);
            let mensaje = valido ? prueba.ok : prueba.error;
            if (!valido && num === 9) mensaje += detalleContrasena(texto);
            mostrarResultado(num, valido, mensaje);
        }

        // Botones "Probar" (ids btnProbar1 ... btnProbar10)
        for (let i = 1; i <= 10; i++) {
            document.getElementById('btnProbar' + i).addEventListener('click', function () { probar(i); });
            // También se puede probar presionando Enter en el campo
            document.getElementById('entrada' + i).addEventListener('keydown', function (e) {
                if (e.key === 'Enter') probar(i);
            });
        }

        // Botones "Limpiar" (una sola clase: .btn-limpiar) limpian el campo y el resultado de su prueba
        document.querySelectorAll('.btn-limpiar').forEach(function (boton) {
            boton.addEventListener('click', function () {
                const seccion = boton.closest('.prueba');
                const entrada = seccion.querySelector('input[type="text"]');
                const resultado = seccion.querySelector('.alert');
                entrada.value = '';
                entrada.classList.remove('is-valid', 'is-invalid');
                resultado.classList.add('d-none');
                resultado.innerHTML = '';
                entrada.focus();
            });
        });