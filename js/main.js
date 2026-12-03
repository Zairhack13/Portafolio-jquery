

$(document).ready(function () {

  

  $('#projectModal').on('show.bs.modal', function (event) {
    const trigger = event.relatedTarget;

    $('#projectModalLabel').text($(trigger).attr('data-project'));
    $('#projectModalBody').text($(trigger).attr('data-detail'));
  });


  function actualizarProyectos() {

    const categoria = $('.filter-btn.active').attr('data-filter') || 'todos';
    const busqueda = $('#projectSearch').val().toLowerCase().trim();

    let encontrados = 0;

    $('[data-category]').each(function () {

      const tarjeta = $(this);
      const categoriaTarjeta = tarjeta.attr('data-category');
      const nombre = tarjeta.find('h3').text().toLowerCase();
      const descripcion = tarjeta.find('.card-text').text().toLowerCase();

      const coincideCategoria =
        categoria === 'todos' || categoriaTarjeta === categoria;

      const coincideBusqueda =
        nombre.includes(busqueda) || descripcion.includes(busqueda);

      const columna = tarjeta.closest('.project-column');

      if (coincideCategoria && coincideBusqueda) {
        columna.show();
        tarjeta.addClass('project-highlight');
        encontrados++;
      } else {
        columna.hide();
        tarjeta.removeClass('project-highlight');
      }
    });

    $('#projectMessage')
      .stop(true, true)
      .fadeOut(150, function () {

        $(this).text('Proyectos encontrados: ' + encontrados);

        if (encontrados === 0) {
          $(this)
            .text('No se encontraron proyectos. Intenta otra búsqueda.')
            .css('color', '#dc3545');
        } else {
          $(this).css('color', '');
        }

        $(this).fadeIn(250);
      });
  }

  // Evento click: seleccionar categoría.
  $('.filter-btn').click(function () {

    $('.filter-btn').removeClass('active');

    $(this).addClass('active');

    $('.filter-btn').attr('aria-pressed', 'false');
    $(this).attr('aria-pressed', 'true');

    actualizarProyectos();
  });

  // Evento keyup: buscar mientras se escribe.
  $('#projectSearch').keyup(function () {
    actualizarProyectos();
  });

  // Evento hover: destacar tarjetas.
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



  const formulario = $('#contactForm');
  const mensajeExito = $('#formSuccess');

  formulario.find('.form-hint').after(
    '<p id="formFeedback" class="small mt-2" aria-live="polite"></p>'
  );

  $('[required]').on('input change', function () {

    const campo = $(this);

    if (this.checkValidity()) {
      campo.removeClass('is-invalid');
      campo.addClass('is-valid');

      $('#formFeedback').text(
        'El campo "' + campo.attr('id') + '" es válido.'
      );

    } else {
      campo.removeClass('is-valid');
      campo.addClass('is-invalid');

      $('#formFeedback').text(
        'Revisa el campo "' + campo.attr('id') + '".'
      );
    }
  });

  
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

    const nombre = $('#nombre').val();

    mensajeExito
      .text(
        '¡Gracias, ' + nombre +
        '! Tus datos se validaron correctamente. ' +
        'Este formulario es una demostración académica y todavía no envía correos.'
      )
      .removeClass('d-none')
      .addClass('border-success')
      .show();

    $('#formFeedback')
      .text('Formulario validado correctamente.')
      .css('color', '#198754');

    formElemento.reset();

    formulario.removeClass('was-validated');

    formulario.find('.form-control, .form-select')
      .removeClass('is-valid is-invalid');
  });


 
  if ($.fn.knob) {

    $('.skill-knob').knob({
      readOnly: true,
      displayInput: true,
      width: 110,
      height: 110,
      thickness: 0.12,
      fgColor: '#6c63ff',
      bgColor: '#e9e9ef',
      font: 'Manrope',
      fontWeight: 'bold',
      format: function (value) {
        return value + '%';
      }
    });

  } else {
    console.error('No se pudo cargar el plugin jQuery Knob.');
  }


 

  const contenedorHabilidades = $('#skillsVisual');

 
  const tituloTecnologias = $('<h3>')
    .addClass('h5 mt-4 mb-3')
    .text('Tecnologías que utilizo');

  const mensajeHabilidades = $('<div>')
    .addClass('alert alert-light mt-3')
    .attr('id', 'skillsInfo')
    .text('Los indicadores representan mi nivel de práctica actual.');

  
  contenedorHabilidades.before(tituloTecnologias);

  contenedorHabilidades.after(mensajeHabilidades);


 
  const tecnologiaOriginal = $('.tech-pill').first();

  const nuevaTecnologia = tecnologiaOriginal.clone();

  nuevaTecnologia
    .text('jQuery')
    .addClass('jquery-pill');

  tecnologiaOriginal.parent().append(nuevaTecnologia);


  
  const padreHabilidades = $('.skill-item').parent();

  const elementosHabilidades = padreHabilidades.children('.skill-item');

 
  elementosHabilidades.each(function () {

    const indicador = $(this).find('.skill-knob');

    
    const titulo = indicador.siblings('h3');

    console.log(
      'Habilidad:',
      titulo.text(),
      'Nivel:',
      indicador.val() + '%'
    );
  });




  const botonInfo = $('<button>')
    .attr('type', 'button')
    .attr('id', 'toggleSkillsInfo')
    .addClass('btn btn-outline-secondary btn-sm mt-2')
    .text('Ver información de las habilidades');


  $('#skillsInfo').after(botonInfo);

  const panelInfo = $('<div>')
    .attr('id', 'skillsDetails')
    .addClass('alert alert-secondary mt-2')
    .text(
      'Las habilidades se muestran mediante indicadores circulares. ' +
      'Los porcentajes representan niveles de práctica académica.'
    )
    .hide();

  botonInfo.after(panelInfo);


  botonInfo.click(function () {

    if (panelInfo.is(':visible')) {

      panelInfo.slideUp(400);

      botonInfo.text('Ver información de las habilidades');

    } else {

      panelInfo.slideDown(400);

      botonInfo.text('Ocultar información de las habilidades');
    }
  });




  const secciones = $('main > section.section-pad');


  secciones.css('opacity', 0);

  function mostrarSecciones() {

    secciones.each(function () {

      const seccion = $(this);

      if (seccion.css('opacity') === '0') {

        const posicion = seccion.offset().top;
        const desplazamiento = $(window).scrollTop();
        const alturaVentana = $(window).height();

       
        if (posicion < desplazamiento + alturaVentana - 100) {

          seccion
            .delay(150)
            .fadeIn(700)
            .animate(
              { opacity: 1 },
              { duration: 300 }
            );
        }
      }
    });
  }

  
  $(window).on('scroll', mostrarSecciones);

 
  mostrarSecciones();




  $('.skill-item').hover(

    function () {

      $(this).find('h3').animate({
        opacity: 0.65
      }, 200);

    },

    function () {

      $(this).find('h3').animate({
        opacity: 1
      }, 200);

    }
  );




  $('#skillsInfo')
    .hide()
    .delay(500)
    .fadeIn(600);

});
