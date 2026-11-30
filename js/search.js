(() => {
  const pages = [
    ["Inicio","../index.html","Presentación, misión y resumen de la candidatura","cee 2027 ceat candidatura compromiso gestión acción estudiantil voto lista"],
    ["Nuestra lista","lista.html","Integrantes, cargos y equipo de trabajo","presidenta vicepresidenta secretario ejecutivo vocería relaciones institucionales finanzas actas deportes delegado especialidades equipo"],
    ["Proyecto y ejes","proyecto.html","Medio ambiente, convivencia, deportes, identidad técnico-profesional y bienestar","eje 1 medio ambiente sustentabilidad escolar reciclaje cuidado naturaleza eje 2 infraestructura convivencia respeto espacios liceo eje 3 deportes recreación vida saludable eje 4 identidad vinculación técnico profesional especialidades tp eje 5 bienestar apoyo participación estudiantil complementario trato justo diversidad"],
    ["Agenda y calendario","agenda.html","Fechas y actividades confirmadas","calendario fechas actividades reuniones campaña electoral votaciones"],
    ["Transparencia","transparencia.html","Seguimiento, compromisos, estados e informes","transparencia rendición cuentas compromisos gestión seguimiento avance"],
    ["Noticias","noticias.html","Comunicados y novedades","noticias novedades avances comunicados anuncios"],
    ["Galería","galeria.html","Imágenes y memoria visual","galería fotos imágenes actividades fotografías"],
    ["CEAT Te Escucha","escucha.html","Opiniones, sugerencias y participación","escuchar opinión sugerencia ideas formulario voz estudiante ceat te escucha"],
    ["Preguntas frecuentes","preguntas.html","Respuestas y consultas habituales","preguntas dudas faq"],
    ["Contacto","contacto.html","Canales de comunicación","contacto instagram correo servicio técnico reportar error problema web"],
    ["Actas y acuerdos","actas.html","Registros y acuerdos publicables","actas acuerdos decisiones reuniones"],
    ["Informes de gestión","informes.html","Avances y resultados verificables","informes resultados gestión avances"],
    ["Comunidad TP","comunidad-tp.html","Especialidades, proyectos y experiencias","técnico profesional tp especialidades talleres prácticas comunidad"],
    ["Memoria de actividades","memoria.html","Registro cronológico de actividades","memoria registro historial cronología actividades"],
    ["Privacidad y participación","terminos-privacidad.html","Uso responsable de la información","privacidad datos términos participación uso responsable"]
  ];
  const input = document.querySelector("#site-search");
  const results = document.querySelector("#search-results");
  const status = document.querySelector("#search-status");
  if (!input || !results || !status) return;
  const normalize = value => String(value).toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
  const render = () => {
    const q = normalize(input.value);
    results.replaceChildren();
    if (!q) { status.textContent = "Escribe una palabra para comenzar."; return; }
    const found = pages.filter(page => normalize(page.join(" ")).includes(q));
    status.textContent = found.length ? found.length + " resultado(s) encontrado(s)." : "No encontramos resultados. Prueba con otra palabra.";
    found.forEach(([title,url,desc]) => {
      const a = document.createElement("a");
      a.className = "public-info-card";
      a.href = url;
      const h = document.createElement("h3"), p = document.createElement("p");
      h.textContent = title; p.textContent = desc; a.append(h,p); results.append(a);
    });
  };
  input.addEventListener("input",render);
  input.addEventListener("search",render);
})();
