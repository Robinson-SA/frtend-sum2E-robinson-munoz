document.addEventListener('DOMContentLoaded', function () {
    var especialidadSelect = document.getElementById('especialidad');
    var medicoSelect = document.getElementById('medico');
    var modalidadSelect = document.getElementById('modalidad');
    var plataformaField = document.getElementById('plataforma-field');

    var medicosPorEspecialidad = {
        'Clinica General': [
            { value: 'juan_aparicio', text: 'Juan Aparicio' },
            { value: 'ana_salinas', text: 'Ana Salinas' }
        ],
        'Cardiologia': [
            { value: 'martin_lopez', text: 'Martín López' },
            { value: 'sofia_ramos', text: 'Sofía Ramos' }
        ],
        'Pediatria': [
            { value: 'deibi_hernandez', text: 'Deibi Hernández' },
            { value: 'laura_morales', text: 'Laura Morales' }
        ],
        'Ginecologia': [
            { value: 'claudia_mendez', text: 'Claudia Méndez' },
            { value: 'valeria_rios', text: 'Valeria Ríos' }
        ],
        'Traumatologia': [
            { value: 'claudio_garcia', text: 'Claudio García' },
            { value: 'fernando_perez', text: 'Fernando Pérez' }
        ],
        'Neurologia': [
            { value: 'mariana_cruz', text: 'Mariana Cruz' },
            { value: 'sebastian_lopez', text: 'Sebastián López' }
        ]
    };

    function actualizarMedico() {
        var especialidad = especialidadSelect.value;
        medicoSelect.innerHTML = '';
        if (!especialidad || !medicosPorEspecialidad[especialidad]) {
            medicoSelect.disabled = true;
            var opcionInicial = document.createElement('option');
            opcionInicial.value = '';
            opcionInicial.textContent = 'Seleccione una especialidad primero';
            medicoSelect.appendChild(opcionInicial);
            return;
        }

        medicoSelect.disabled = false;
        var opcionInicial = document.createElement('option');
        opcionInicial.value = '';
        opcionInicial.textContent = 'Seleccione médico';
        medicoSelect.appendChild(opcionInicial);

        medicosPorEspecialidad[especialidad].forEach(function (medico) {
            var opcion = document.createElement('option');
            opcion.value = medico.value;
            opcion.textContent = medico.text;
            medicoSelect.appendChild(opcion);
        });
    }

    function actualizarPlataforma() {
        if (modalidadSelect.value === 'Videoconsulta') {
            plataformaField.classList.remove('hidden');
            plataformaField.querySelector('select').required = true;
        } else {
            plataformaField.classList.add('hidden');
            plataformaField.querySelector('select').required = false;
            plataformaField.querySelector('select').value = '';
        }
    }

    especialidadSelect.addEventListener('change', actualizarMedico);
    modalidadSelect.addEventListener('change', actualizarPlataforma);

    actualizarMedico();
    actualizarPlataforma();
});
