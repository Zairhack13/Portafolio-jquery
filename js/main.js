
// Esperamos a que el documento esté listo.
$(document).ready(function () {

  // ==========================================
  // 1. MODAL DINÁMICO DE LOS PROYECTOS
  // ==========================================

  $('#projectModal').on('show.bs.modal', function (event) {
    const trigger = event.relatedTarget;

    $('#projectModalLabel').text($(trigger).attr('data-project'));
    $('#projectModalBody').text($(trigger).attr('data-detail'));
  });


  // ==========================================
  // 2. FILTRAR Y BUSCAR PROYECTOS
  // ==========================================

  function actualizarProyectos() {
    const categoria = $('.filter-btn.active').attr('data-filter');
    const busqueda = $('#projectSearch').val().toLowerCase().trim();

    let encontrados = 0;

    // Selector por atributo y por elemento HTML.
    $('[data-category]').each(function () {
      const tarjeta = $(this);
      const categoriaTarjeta = tarjeta.attr('data-category');
      const nombre = tarjeta.find('h3').text().toLowerCase();
      const descripcion = tarjeta.find('.card-text').text().toLowerCase();

      const coincideCategoria =
        categoria === 'todos' || categoriaTarjeta === categoria;

      const coincideBusqueda =
        nombre.includes(busqueda) || descripcion.includes(busqueda);

      const columna = tarjeta.closest('.col-12');

      if (coincideCategoria && coincideBusqueda) {
        columna.show();
        tarjeta.addClass('project-highlight');
        encontrados++;
      } else {
        columna.hide();
        tarjeta.removeClass('project-highlight');
      }
    });

    // Método .html() y .append().
    $('#projectMessage').html('');
    $('#projectMessage').append(
      $('<span>').text('Proyectos encontrados: ' + encontrados)
    );

    // Selector :visible.
    if ($('.project-card:visible').length === 0) {
      $('#projectMessage').text('No se encontraron proyectos. Intenta otra búsqueda.');
      $('#projectMessage').css('color', '#dc3545');
    } else {
      $('#projectMessage').css('color', '');
    }
  }

  // Evento click: seleccionar categoría.
  $('.filter-btn').click(function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    // Método .attr() para actualizar el estado del botón.
    $('.filter-btn').attr('aria-pressed', 'false');
    $(this).attr('aria-pressed', 'true');

    actualizarProyectos();
  });

  // Evento keyup: buscar mientras se escribe.
  $('#projectSearch').keyup(function () {
    actualizarProyectos();
  });

  // Evento hover: destacar una tarjeta al pasar el cursor.
  $('.project-card').hover(
    function () {
      $(this).css('transform', 'translateY(-5px)');
      $(this).addClass('project-highlight');
    },
    function () {
      $(this).css('transform', '');
      $(this).removeClass('project-highlight');
    }
  );


  // ==========================================
  // 3. VALIDACIÓN Y RESPUESTA DEL FORMULARIO
  // ==========================================

  const formulario = $('#contactForm');
  const mensajeExito = $('#formSuccess');

  // Agregamos un mensaje para orientar al usuario.
  formulario.find('.form-hint').after(
    '<p id="formFeedback" class="small mt-2" aria-live="polite"></p>'
  );

  // Selector por atributo: campos obligatorios.
  $('[required]').on('input change', function () {
    const campo = $(this);

    if (this.checkValidity()) {
      campo.removeClass('is-invalid');
      campo.addClass('is-valid');
      $('#formFeedback').text('El campo "' + campo.attr('id') + '" es válido.');
    } else {
      campo.removeClass('is-valid');
      campo.addClass('is-invalid');
      $('#formFeedback').text('Revisa el campo "' + campo.attr('id') + '".');
    }
  });

  // Evento submit: revisar el formulario.
  formulario.submit(function (event) {
    event.preventDefault();
    event.stopPropagation();

    const formElemento = this;

    if (!formElemento.checkValidity()) {
      mensajeExito.hide();
      formulario.addClass('was-validated');
      $('#formFeedback')
        .text('Hay campos pendientes o incorrectos. Revisa el formulario.')
        .css('color', '#dc3545');

      return;
    }

    formulario.addClass('was-validated');

    // Método .val(): recuperamos el nombre escrito.
    const nombre = $('#nombre').val();

    // Método .text(): mostramos el mensaje personalizado.
    mensajeExito
      .text('¡Gracias, ' + nombre + '! Tus datos se validaron correctamente. Este formulario es una demostración académica y todavía no envía correos.')
      .removeClass('d-none')
      .show();

    $('#formFeedback')
      .text('Formulario validado correctamente.')
      .css('color', '#198754');

    // Método .toggleClass(): alterna una clase visual.
    mensajeExito.toggleClass('border-success');

    // Limpiamos los campos después de mostrar la confirmación.
    formElemento.reset();
    formulario.removeClass('was-validated');
    formulario.find('.form-control, .form-select')
      .removeClass('is-valid is-invalid');
  });

});
