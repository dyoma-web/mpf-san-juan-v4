# Ministerio Público de San Juan · Maqueta v4

Cuarta maqueta de trabajo del nuevo sitio del Ministerio Público de San Juan. Atiende los 116 comentarios que el equipo del Ministerio dejó sobre la [versión 3](https://github.com/dyoma-web/mpf-san-juan-v3) y los contenidos de la matriz que envió el 27 de noviembre de 2026.

> **Versión 4.2: se ve como el sitio final.** Incluye las autoridades, los equipos fiscales, los teléfonos y los correos que envió el Ministerio, y los PDF de resoluciones y turnos en `assets/docs/`. No lleva avisos de maqueta. Se publica con `noindex` mientras no esté en el dominio del Ministerio.

## Qué cambió respecto de la versión 3

- **Inicio:** textos nuevos del carrusel, prevención con seis temas, videos del canal oficial y novedades reales.
- **Sobre el MP:** denominación «Ministerio Público Fiscal y Tutelar», tercera caja sobre la Defensa, hitos con sus normas, índice de resoluciones de Fiscalía General, estructura con las Secretarías y la UFI de Ejecución Penal, y enlaces al Digesto Jurídico.
- **Asesorías:** precisiones jurídicas, turnos por Circunscripción, cinco Asesorías de la ciudad y video.
- **Unidades Fiscales:** texto nuevo de la UAT, video y direcciones de cada Unidad, y contenidos propios de cinco UFI.
- **Prevención:** estafas y delitos informáticos en una sola sección, MASI y Ley Penal Juvenil.
- **Novedades:** siete notas con texto completo, en `src/data/noticias.mjs`.

El estado de cada comentario y de cada fila de la matriz está en el registro de Excel que acompaña esta versión (no se publica en este repositorio).

## Versiones y vuelta atrás

Cada versión de la maqueta vive en su propio repositorio y su propia dirección, y ninguna reemplaza a la anterior: [v1](https://github.com/dyoma-web/mpf-san-juan), [v2](https://github.com/dyoma-web/mpf-san-juan-v2), [v3](https://github.com/dyoma-web/mpf-san-juan-v3) y esta. Dentro de esta versión, cada publicación queda como un commit y las entregas se marcan con una etiqueta (`v4.0`, `v4.1`, `v4.2`…). Para volver a una entrega anterior: `git revert` del commit o volver a publicar la etiqueta.

Las marcas `[[pend|…]]` y `[[rec|…]]` ya no se usan: si queda alguna en una página, el generador la quita.

## Bases de esta versión

- **Propósito:** frase acordada en el taller creativo y sus cuatro criterios de evaluación (`institucional.html#proposito`).
- **Taller de justicia abierta:** micrositio por UFI, objetos recuperados, denuncia o protección, Asesoría de turno, escuelas y denuncia preventiva, soluciones alternativas, dictámenes y doctrina, audiencias con confidencialidad y distancias en la Segunda Circunscripción.
- **Página 1** ([mpf-san-juan](https://github.com/dyoma-web/mpf-san-juan)): sala de prensa, documentos, datos abiertos, acceso a la información y sedes.
- **Página 2** ([mpf-san-juan-v2](https://github.com/dyoma-web/mpf-san-juan-v2)): estructura del documento «Propuesta web - Ideas», ¿Dónde acudo?, fichas de UFI y Asesorías.
- **Identidad:** logo oficial bicolor y gama cromática (#415D6E, #C6C6C5), Red Hat Display.

Las versiones 1 y 2 se conservan como referencia.

## Páginas

Inicio · Conocé el MP · El MP te lo explica · ¿Dónde acudo? · Soluciones alternativas · Objetos recuperados · Prevención · Unidades Fiscales y un micrositio por UFI · Sedes por departamento · Asesorías y turnos · Para instituciones · Noticias · Sala de prensa · Justicia abierta · Dictámenes y documentos · Acceso interno · Contacto · Sobre esta maqueta.

## Uso

```bash
npm run build      # genera dist/
npm run preview    # genera y sirve dist/
```

- Los micrositios de UFI se generan desde `src/data/ufis.mjs`.
- `[[pend]]` o `[[pend|Teléfono]]` en cualquier página marca un dato reservado: para completarlo, se reemplaza esa marca por el dato real.
- Cada push a `main` publica el sitio en GitHub Pages.

## Comentarios en vivo

Usa el hub de revisión compartido (`site: mpf-san-juan-v4`). `assets/js/review.js` y `assets/css/review.css` se copian del hub: no se editan aquí. Se activa con `?revision=CODIGO`; el código no está en este repositorio.
