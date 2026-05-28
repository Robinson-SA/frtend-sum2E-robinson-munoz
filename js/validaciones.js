document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.turno-form');
    const especialidadSelect = document.getElementById('especialidad');
    const medicoSelect = document.getElementById('medico');
    const modalidadSelect = document.getElementById('modalidad');
    const plataformaGroup = document.getElementById('plataforma-group');
    const plataformaSelect = document.getElementById('plataforma');
    const coberturaSelect = document.getElementById('cobertura');
    const credencialGroup = document.getElementById('credencial-group');
    const planGroup = document.getElementById('plan-group');
    const credencialInput = document.getElementById('numero_credencial');
    const planInput = document.getElementById('plan');
    const primeraVisitaCheckbox = document.getElementById('primera-visita');
    const conoceGroup = document.getElementById('conoce-group');
    const conoceInput = document.getElementById('como_nos_conocio');
    const estudiosPreviosCheckbox = document.getElementById('estudios-previos');
    const descripcionEstudiosGroup = document.getElementById('descripcion-estudios-group');
    const descripcionEstudios = document.getElementById('descripcion_estudios');
    const confirmacionMensaje = document.getElementById('confirmacion-mensaje');

    const medicosPorEspecialidad = {
        clinica_general: [
            { value: 'juan_aparicio', label: 'Juan Aparicio' },
            { value: 'laura_lopez', label: 'Laura López' }
        ],
        cardiologia: [
            { value: 'martin_perez', label: 'Martín Pérez' },
            { value: 'valeria_suarez', label: 'Valeria Suárez' }
        ],
        pediatria: [
            { value: 'deibi_hernandez', label: 'Deibi Hernández' },
            { value: 'lucas_molina', label: 'Lucas Molina' }
        ],
        ginecologia: [
            { value: 'ana_rodriguez', label: 'Ana Rodríguez' },
            { value: 'carla_gomez', label: 'Carla Gómez' }
        ],
        traumatologia: [
            { value: 'claudio_garcia', label: 'Claudio García' },
            { value: 'emilio_castro', label: 'Emilio Castro' }
        ],
        neurologia: [
            { value: 'isabel_torres', label: 'Isabel Torres' },
            { value: 'federico_diaz', label: 'Federico Díaz' }
        ]
    };

    function setVisibility(element, visible) {
        if (visible) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    }

    function actualizarMedicos() {
        const especialidad = especialidadSelect.value;
        medicoSelect.innerHTML = '';

        if (!especialidad || !medicosPorEspecialidad[especialidad]) {
            medicoSelect.disabled = true;
            medicoSelect.innerHTML = '<option value="">Seleccione primero una especialidad</option>';
            return;
        }

        medicoSelect.disabled = false;
        medicoSelect.innerHTML = '<option value="">Seleccione un médico</option>';
        medicosPorEspecialidad[especialidad].forEach(function (medico) {
            const option = document.createElement('option');
            option.value = medico.value;
            option.textContent = medico.label;
            medicoSelect.appendChild(option);
        });
    }

    function actualizarPlataforma() {
        const modalidad = modalidadSelect.value;
        const mostrar = modalidad === 'videoconsulta';
        setVisibility(plataformaGroup, mostrar);
        if (mostrar) {
            plataformaSelect.setAttribute('required', 'required');
        } else {
            plataformaSelect.removeAttribute('required');
            plataformaSelect.value = '';
        }
    }

    function actualizarCobertura() {
        const cobertura = coberturaSelect.value;
        const necesitaDatos = cobertura !== '' && cobertura !== 'particular';
        setVisibility(credencialGroup, necesitaDatos);
        setVisibility(planGroup, necesitaDatos);

        if (necesitaDatos) {
            credencialInput.setAttribute('required', 'required');
            planInput.setAttribute('required', 'required');
        } else {
            credencialInput.removeAttribute('required');
            planInput.removeAttribute('required');
            credencialInput.value = '';
            planInput.value = '';
        }
    }

    function actualizarPrimerVisita() {
        const mostrar = primeraVisitaCheckbox.checked;
        setVisibility(conoceGroup, mostrar);
        if (mostrar) {
            conoceInput.setAttribute('required', 'required');
        } else {
            conoceInput.removeAttribute('required');
            conoceInput.value = '';
        }
    }

    function actualizarEstudiosPrevios() {
        const mostrar = estudiosPreviosCheckbox.checked;
        setVisibility(descripcionEstudiosGroup, mostrar);
        if (mostrar) {
            descripcionEstudios.setAttribute('required', 'required');
        } else {
            descripcionEstudios.removeAttribute('required');
            descripcionEstudios.value = '';
        }
    }

    function marcarCampo(field, valido) {
        if (valido) {
            field.classList.remove('campo-error');
            field.classList.add('campo-ok');
        } else {
            field.classList.remove('campo-ok');
            field.classList.add('campo-error');
        }
    }

    function esVisible(field) {
        return !field.closest('.hidden') && !field.disabled;
    }

    function validarCampo(field) {
        if (!esVisible(field)) {
            field.classList.remove('campo-error', 'campo-ok');
            return true;
        }

        let valor = '';
        if (field.type === 'checkbox') {
            return true;
        }

        if (field.tagName === 'SELECT' || field.tagName === 'INPUT' || field.tagName === 'TEXTAREA') {
            valor = field.value.trim();
        }

        if (field.required && valor === '') {
            return false;
        }

        if (field.type === 'email' && valor !== '' && !field.checkValidity()) {
            return false;
        }

        if (field.id === 'numero_credencial' && valor !== '') {
            if (!/^[A-Za-z0-9]{5,}$/.test(valor)) {
                return false;
            }
        }

        if ((field.id === 'motivo_consulta' || field.id === 'descripcion_estudios') && valor !== '') {
            return valor.length >= 20;
        }

        return true;
    }

    function validarFormulario(event) {
        event.preventDefault();
        confirmacionMensaje.classList.add('hidden');
        confirmacionMensaje.innerHTML = '';

        const campos = Array.from(form.querySelectorAll('input, select, textarea')).filter(function (field) {
            return field.type !== 'checkbox';
        });

        let primerInvalido = null;
        let errores = false;

        campos.forEach(function (field) {
            const valido = validarCampo(field);
            marcarCampo(field, valido);
            if (!valido && !primerInvalido) {
                primerInvalido = field;
                errores = true;
            }
        });

        if (primerInvalido) {
            primerInvalido.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        const nombre = form.nombre.value.trim();
        const apellido = form.apellido.value.trim();
        const especialidad = especialidadSelect.options[especialidadSelect.selectedIndex].text;
        const fecha = form.fecha_turno.value;
        const hora = form.hora_turno.value;
        const turnoNumero = `TURN-${Math.floor(10000 + Math.random() * 90000)}`;

        const fechaFormateada = fecha ? new Date(fecha).toLocaleDateString('es-AR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '';

        confirmacionMensaje.innerHTML = `
            <p><strong>Turno generado:</strong> ${turnoNumero}</p>
            <p><strong>Paciente:</strong> ${nombre} ${apellido}</p>
            <p><strong>Especialidad:</strong> ${especialidad}</p>
            <p><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p><strong>Hora:</strong> ${hora}</p>
        `;

        confirmacionMensaje.classList.remove('hidden');
        confirmacionMensaje.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.reset();
        actualizarMedicos();
        actualizarPlataforma();
        actualizarCobertura();
        actualizarPrimerVisita();
        actualizarEstudiosPrevios();
    }

    especialidadSelect.addEventListener('change', actualizarMedicos);
    modalidadSelect.addEventListener('change', actualizarPlataforma);
    coberturaSelect.addEventListener('change', actualizarCobertura);
    primeraVisitaCheckbox.addEventListener('change', actualizarPrimerVisita);
    estudiosPreviosCheckbox.addEventListener('change', actualizarEstudiosPrevios);
    form.addEventListener('submit', validarFormulario);

    actualizarMedicos();
    actualizarPlataforma();
    actualizarCobertura();
    actualizarPrimerVisita();
    actualizarEstudiosPrevios();
});
