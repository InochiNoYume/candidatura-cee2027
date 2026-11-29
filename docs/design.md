# Plan de evolución visual · CEE 2027

> Documento de planificación para una mejora visual gradual y con identidad propia. No se cambian los colores existentes ni se rediseña el sitio desde cero.

## Objetivo

Refinar la interfaz actual para que se sienta editorial, institucional, humana y específica de una candidatura estudiantil; evitar la estética genérica de plantilla o de diseño generado automáticamente. La evolución se hará sobre los componentes y estilos existentes, conservando el contenido, la accesibilidad y la identidad CEE 2027 · CEAT.

## Reglas que no se negocian

- **Paleta:** conservar los colores y variables actuales. No introducir una nueva paleta, recolorear la marca ni cambiar los acentos.
- **Contenido:** no inventar actividades, resultados, cargos, datos, promesas nuevas ni fechas.
- **Arquitectura:** mantener HTML, CSS y JavaScript existentes; no introducir framework ni dependencias solo para efectos visuales.
- **Accesibilidad:** conservar estructura semántica, navegación por teclado, contraste, foco visible y respeto a `prefers-reduced-motion`.
- **Responsive:** diseñar y revisar móvil, tablet y escritorio de forma intencional; evitar que un breakpoint sea solo una reducción del diseño desktop.
- **Consistencia:** cambios compartidos deben centralizarse en los estilos comunes y no duplicarse por página.

## Dirección artística

**Editorial estudiantil con lenguaje institucional.** Composiciones inspiradas en publicaciones, boletines, dossiers y señalética: títulos con carácter, ritmos visuales, numeración de secciones, líneas, espacios deliberados y fotografías como protagonistas cuando ya existen recursos autorizados.

El resultado debe ser sobrio y memorable, sin exceso de efectos, sin una cuadrícula de tarjetas repetida en todas partes y sin una apariencia futurista artificial.

### Tipografía

- Explorar una tipografía de display con carácter para títulos y titulares, y una tipografía de lectura clara para cuerpo, navegación y controles.
- Evitar familias de uso masivo como Arial, Inter y Roboto, y no sustituirlas por otra elección de moda sin criterio.
- Verificar licencia, carga, rendimiento, acentos en español, legibilidad en tamaños pequeños y fallback local antes de integrar fuentes.
- Establecer una escala tipográfica coherente mediante variables CSS y tamaños fluidos donde sean apropiados.

### Composición y ritmo

- Alternar composiciones: bloques editoriales, secciones de ancho completo, columnas asimétricas, listas, destacados, líneas de tiempo y tarjetas solo cuando el contenido lo justifique.
- Reducir cajas y bordes innecesarios; usar separación, jerarquía, alineación y contraste como herramientas principales.
- Dar intención a los espacios vacíos y evitar secciones que se sientan repetidas.
- Conservar una lectura clara y el orden de navegación.

### Fondo, capas y atmósfera

- Trabajar con las tonalidades ya existentes para crear capas, gradientes discretos, tramas geométricas o detalles de textura contextual.
- Evitar fondos decorativos que dificulten la lectura, aumenten el peso visual o compitan con fotografías y contenido.
- Mantener el fondo y los recursos decorativos ligeros en móviles y dispositivos de menor rendimiento.

### Movimiento

- Priorizar animaciones puntuales de entrada, revelado escalonado y transiciones de estado que refuercen la jerarquía.
- Usar CSS para animaciones de elementos HTML; evitar añadir librerías de movimiento sin necesidad demostrable.
- No animar cada tarjeta o elemento de forma indiscriminada.
- Respetar `prefers-reduced-motion: reduce`, desactivar movimiento no esencial y no esconder contenido hasta que JavaScript esté disponible.

## Alcance de la evolución

### 1. Inicio

- Replantear la composición del hero sin cambiar su contenido, identidad, imagen grupal ni colores.
- Refinar la jerarquía entre titular, bajada, llamadas a la acción y señalética.
- Dar más intención visual a la banda de datos y a los accesos rápidos, evitando que todo se convierta en tarjetas uniformes.
- Revisar la transición entre hero, secciones y footer.

### 2. Nuestra lista

- Mantener los integrantes y la información existente.
- Revisar la composición de perfiles, proporciones de imagen y orden de lectura.
- Priorizar una presentación editorial clara en tablet y escritorio y una lectura cómoda en móvil.
- Evitar cortes de fotografía, alturas rígidas y espacios desequilibrados.

### 3. Proyecto y ejes

- Distinguir visualmente los cuatro ejes oficiales y el quinto eje complementario sin alterar su clasificación ni redacción.
- Mejorar la secuencia, jerarquía, imágenes y navegación entre ejes.
- Evitar repetir el mismo componente visual para cada eje cuando una composición variada mejore la lectura.

### 4. Páginas informativas y participación

- Aplicar coherencia tipográfica y de espacios a Agenda, Contacto, Preguntas frecuentes y CEAT Te Escucha.
- Mantener el estado de mantenimiento indefinido en las páginas que ya lo tienen, junto con sus mensajes y canal de Instagram; no convertirlas en secciones activas ni inventar contenido.
- Mejorar formulario, estados, botones, avisos y legibilidad, sin cambiar los enlaces ni los comportamientos actuales.

### 5. Elementos globales

- Revisar cabecera, navegación móvil, footer, botones, enlaces, foco, mensajes, asistente, búsqueda y páginas de error.
- Evitar alterar funciones o integraciones salvo que una corrección visual requiera un ajuste pequeño y probado.
- Mantener la navegación móvil usable, con estados claros y cierre correcto.

## Responsive: criterios por dispositivo

- **Móvil:** lectura prioritaria, controles cómodos al tacto, composición vertical, imágenes bien encuadradas, nada de desbordamiento horizontal y animaciones ligeras.
- **Tablet:** aprovechar el ancho con columnas y jerarquías propias; no dejar componentes flotando ni imágenes recortadas por reglas heredadas.
- **Escritorio:** usar el espacio con intención, límites de lectura, composiciones editoriales y equilibrio entre texto y visuales; no agrandar simplemente los bloques móviles.

## Fases de ejecución

1. **Auditoría y especificación:** documentada en `design.md`; base visual y primeros refinamientos CSS ya implementados en este PR.
2. **Fundamentos visuales:** en curso; tokens editoriales, tipografía display serif, microinteracciones, tratamiento de componentes y ritmo responsive añadidos.
3. **Renovación por páginas:** pendiente de revisión visual por página y ajustes específicos.
4. **Interacciones:** refinamientos CSS globales aplicados; falta validar interacciones concretas en capturas y dispositivos.
5. **Revisión responsive y visual:** pendiente de capturas y comprobaciones de render real.
6. **Auditoría final:** CI, enlaces, estructura, accesibilidad, consola, rendimiento y capturas; resolver errores antes de considerar el trabajo listo.

## Criterios de aceptación

- La paleta e identidad de color actuales se mantienen intactas.
- El diseño se siente específico del proyecto y no como una plantilla genérica.
- Las páginas tienen variedad compositiva con una lógica consistente.
- No hay errores de contenido, rutas, imágenes, navegación ni interacciones.
- Móvil, tablet y escritorio se ven deliberadamente diseñados y funcionales.
- Movimiento no esencial se reduce o elimina cuando el usuario lo solicita mediante su configuración de accesibilidad.
- No se agregan dependencias pesadas para efectos cosméticos.
- Las validaciones automatizadas y las revisiones visuales se completan antes del cierre.

## Fuera de alcance

- Cambio de paleta, logo o identidad.
- Reescritura o expansión de propuestas y contenido institucional.
- Nuevas funciones, integraciones, formularios o servicios.
- Publicar como realizadas iniciativas que son propuestas.
- Reemplazar la arquitectura estática por un framework.


## Auditoría de la primera implementación (29-11-2026)

**Resultado de la rama preview** `docs/design-system-plan`, commit `e445cfb`:

- CI / Site quality checks: **correcto**.
- Auditoría responsive: **120/120** combinaciones (20 rutas × 6 viewports); **0 fallos bloqueantes**, **0 problemas de accesibilidad axe** y **80/80 capturas**.
- Asistente CEE: **7/7 pruebas**.
- Lighthouse (páginas principales, móvil / escritorio):
  - Performance: Inicio 81 / 100 y 100 / 100; Nuestra lista 77 / 100 y 97 / 100; Proyecto 100 / 100 y 100 / 100; CEAT Te Escucha 75 / 100 y 91 / 100.
  - Accesibilidad: **100 / 100** en las ocho ejecuciones.
  - Best Practices: **96 / 100** en todas; Lighthouse detectó errores de consola ligados a Cloudflare Insights/RUM con bloqueo CORS de un recurso externo.
  - SEO: **69 / 100** en todas las páginas auditadas por la directiva de respuesta `X-Robots-Tag: noindex` del entorno preview. No quitar ni alterar esa protección del preview; volver a auditar SEO en el dominio de producción si corresponde.
- Capturas de Inicio, Nuestra lista y Proyecto revisadas en móvil, tablet y escritorio: la composición general se mantiene estable y no se observaron defectos visuales bloqueantes en esta revisión inicial.


## Estado actualizado

- Primera capa del sistema editorial CSS aplicada y desplegada en preview.
- Validación estructural y auditoría responsive completadas con éxito.
- Se conservan paleta, contenido, arquitectura, eje complementario y dependencias.
- Antes de fusionar: completar la revisión página por página e interacciones globales, considerar los avisos externos de Lighthouse, y revisar los cambios de la PR en conjunto.


## Segunda revisión de legibilidad (29-11-2026)

Se refinan las tarjetas de integrantes: textos descriptivos y responsabilidades con tamaños legibles, etiquetas de rol con escala controlada, resumen de funciones con área táctil mínima de 44 px y distribución de dos columnas en tablet / una columna en móvil. Se conserva el diseño de escritorio y la fotografía grupal.

Validación pendiente para este commit: CI y auditoría visual automatizada se dispararon tras el cambio; revisar sus resultados y capturas antes de aprobar el PR.


## Auditoría de cierre del rediseño (29-11-2026)

La auditoría live del commit `418c38b` terminó correctamente:

- **120/120** pruebas de página y viewport (20 rutas × 6 tamaños), **0 fallos bloqueantes**, **0 violaciones axe**, **80/80 capturas**, **sin advertencias ni fallos reportados**.
- **Asistente CEE: 7/7** pruebas (ejes, integrantes/cargos, agenda, transparencia, audiencia estudiantil, audiencia docente y pregunta fuera de alcance). Las respuestas no expusieron metadatos de fuente.
- **Lighthouse accesibilidad: 100/100** en las 8 ejecuciones (4 páginas × móvil/escritorio).
- **Performance:** Inicio 81 móvil / 100 escritorio; Nuestra lista 76 / 97; Proyecto 100 / 100; CEAT Te Escucha 75 / 91.
- **Best Practices: 96/100** en todas las ejecuciones, con aviso de consola externo de Cloudflare Web Analytics/RUM (CORS en Preview). No se modificó la analítica.
- **SEO: 69/100** en Preview por su protección de indexación `noindex`, que debe mantenerse.
- Se revisaron visualmente capturas recientes de Nuestra lista en móvil, tablet y escritorio: el grupo fotográfico se mantiene completo, la lista es una columna en móvil y dos en tablet; en escritorio se distribuye en cuatro columnas. Las tarjetas y roles se leen y los asesores permanecen separados y sin confirmar. No se detectó un defecto visual bloqueante en estas capturas.

El informe completo y las 80 capturas se conservaron como artefacto de la ejecución de GitHub Actions. Estos resultados corresponden a la auditoría del commit `418c38b`; la revisión del README en el commit siguiente no altera los estilos. La auditoría de ese último commit está en curso.

## Corrección documental

El README se actualizó para reflejar que no se publicarán retratos individuales y que las imágenes de los ejes tienen licencias confirmadas para uso en el sitio. La decisión sobre imágenes individuales queda cerrada: no se crearán ni solicitarán.


## Confirmaciones finales del proyecto

- Los recursos visuales de los cinco ejes tienen licencia confirmada para su uso en el sitio; no se requiere reemplazo ni revisión de licencias.
- CEAT Te Escucha: el formulario oficial fue probado con un envío real y funciona correctamente.
