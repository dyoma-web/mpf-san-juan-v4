// Novedades del lanzamiento. Fuente: documento «NOTICIAS para web», enviado por la Oficina de
// Comunicación del Ministerio Público (matriz de contenidos, CT-070, noviembre de 2026).
const p = (...t) => t.map((x) => `<p>${x}</p>`).join('\n');
const h = (t) => `<h2 class="h3">${t}</h2>`;
const ul = (a) => `<ul class="checks">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;

export const NOTICIAS = [
  {
    slug: 'criptomonedas', cat: 'relevantes', unidad: 'UFI Delitos Informáticos y Estafas', etiqueta: 'Caso relevante · UFI Delitos Informáticos y Estafas',
    titulo: 'Una investigación permitió recuperar casi $4 millones de una estafa con criptomonedas y restituirlos a la víctima',
    bajada: 'La rápida intervención de la Fiscalía permitió congelar fondos que permanecían en una plataforma de intercambio de criptomonedas y gestionar judicialmente su devolución.',
    cuerpo: [
      p('Una investigación de la Unidad Fiscal de Delitos Informáticos y Estafas del Ministerio Público de San Juan logró recuperar aproximadamente $3.800.000 que habían quedado retenidos en una plataforma de criptomonedas, luego de que un hombre fuera víctima de una maniobra de defraudación informática vinculada a una supuesta inversión financiera.',
        'El resultado fue posible gracias a la celeridad de las medidas dispuestas por la Fiscalía, que permitieron identificar el recorrido de los fondos, requerir información a la plataforma involucrada y solicitar el congelamiento del dinero que todavía permanecía disponible. Después se gestionó ante la Justicia la reversión de esos activos a favor del damnificado, quien confirmó el 11 de noviembre haber recibido el importe en su cuenta.'),
      h('Una supuesta inversión que terminó en una estafa'),
      p('La investigación se inició el 2 de octubre de 2026, a partir de la denuncia de un hombre que relató haber sido contactado, durante agosto, por personas que se presentaban como asesores de inversiones en criptomonedas.',
        'A través de comunicaciones por WhatsApp, los supuestos operadores lo guiaron para descargar aplicaciones, abrir una cuenta en la plataforma Ripio y realizar distintas operaciones. Incluso lo indujeron a solicitar préstamos en el Banco Galicia y en el Banco de la Nación Argentina para incrementar el capital destinado a las inversiones.',
        'La maniobra se extendió hasta que le exigieron un nuevo pago de $8.000.000 para retirar supuestas ganancias. Ante ese requerimiento, el hombre advirtió que había sido víctima de una estafa y estimó su perjuicio en aproximadamente $13.000.000.'),
      h('La investigación y la recuperación de los fondos'),
      p('La Unidad Fiscal dispuso medidas urgentes para reconstruir el circuito financiero. Entre las primeras acciones, se libró un oficio a Ripio - Moonbird SRL, con el levantamiento del secreto bancario y el pedido de congelamiento de los fondos existentes en la cuenta del damnificado.',
        'La respuesta, recibida el 2 de noviembre, permitió establecer que se habían acreditado depósitos por $14.260.000 y que desde esa cuenta se habían enviado criptoactivos por un equivalente aproximado a $12.140.340 hacia dos direcciones externas. Todavía permanecía un saldo de 2.329,47616 USDT, equivalente a unos $3.800.000, que había sido bloqueado.',
        'Con esa información, la Fiscalía solicitó al juez de Control de Garantías, Dr. Juan Gabriel Meglioli, la reversión de los fondos a favor de la víctima. La medida fue autorizada y cumplida.',
        'La intervención permitió recuperar la totalidad del saldo que permanecía en la plataforma, aunque no fue posible identificar a los responsables de la maniobra, que utilizaron líneas telefónicas del exterior y direcciones de criptomonedas sin titular identificado.'),
      h('Recomendaciones para evitar estafas con criptomonedas'),
      ul(['<strong>Desconfiá de las ganancias extraordinarias:</strong> ninguna inversión legítima garantiza rentabilidades elevadas en poco tiempo.', '<strong>Verificá la identidad de los asesores:</strong> no confíes únicamente en perfiles de redes sociales o contactos por WhatsApp.', '<strong>No transfieras dinero por indicación de desconocidos.</strong>', '<strong>No pidas préstamos para invertir por recomendación de terceros.</strong>', '<strong>No compartas claves ni códigos de seguridad.</strong>', '<strong>Desconfiá de los pagos adicionales para retirar ganancias:</strong> es una señal de alerta frecuente.', '<strong>No actúes bajo presión.</strong>']),
      h('¿Qué hacer si sospechás que fuiste víctima de una estafa?'),
      p('Interrumpí de inmediato las transferencias y el contacto con los supuestos asesores. Conservá todas las pruebas: conversaciones, números telefónicos, comprobantes, datos de las cuentas receptoras, direcciones de billeteras y capturas de pantalla.',
        'Denunciá lo antes posible. La rapidez puede ser determinante para que las autoridades soliciten medidas urgentes de identificación, rastreo y congelamiento de los fondos.')
    ].join('\n')
  },
  {
    slug: 'chofer-aplicacion', cat: 'relevantes', unidad: 'UFI Delitos contra la Propiedad', etiqueta: 'Caso relevante · UFI Delitos contra la Propiedad',
    titulo: 'Dos condenas de prisión efectiva por el asalto a un chofer de una aplicación de viajes',
    bajada: 'La investigación permitió esclarecer el asalto y obtener dos condenas de cumplimiento efectivo mediante juicios abreviados. Uno de los condenados fue declarado reincidente.',
    cuerpo: [
      p('El Ministerio Público de San Juan, a través de la Unidad Fiscal Delitos contra la Propiedad, obtuvo dos condenas de cumplimiento efectivo en una investigación por un robo cometido contra un chofer de una aplicación de transporte de pasajeros.'),
      h('Cómo ocurrió el hecho'),
      p('El episodio ocurrió el 18 de octubre de 2026, alrededor de las 23:30, cuando el conductor recibió una solicitud de viaje con destino a un domicilio de Capital. Al llegar al lugar, fue abordado por uno de los involucrados, que intentó sustraerle el teléfono celular mediante el uso de la fuerza. Ante la resistencia de la víctima, otras dos personas se sumaron a la agresión y lograron sustraerle una riñonera con documentación personal y tarjetas bancarias. Luego se dieron a la fuga.'),
      h('Una respuesta judicial efectiva'),
      ul(['<strong>Uno de los imputados:</strong> 3 años y 10 meses de prisión de cumplimiento efectivo.', '<strong>Otro de los imputados:</strong> 9 años y 6 meses de prisión de cumplimiento efectivo, con declaración de reincidencia.']),
      h('El trabajo de la Unidad Fiscal'),
      p('La investigación estuvo a cargo del equipo fiscal de la Unidad Fiscal Delitos contra la Propiedad, integrado por los doctores Cristian Catalano y Carlos Yanzón, y las doctoras Florencia Caillet, Carla Savall, Mariana Otiñano, Andrea Gómez y Milagros Pelayes.')
    ].join('\n')
  },
  {
    slug: 'anivi-valoracion-prueba', cat: 'relevantes', unidad: 'UFI ANIVI', etiqueta: 'Caso relevante · UFI ANIVI',
    titulo: 'Un fallo que destaca la valoración integral de la prueba en un caso de abuso sexual infantil',
    bajada: 'Tras una condena de 11 años de prisión, el Tribunal validó las pericias médicas y psicológicas presentadas por el Ministerio Público durante el juicio.',
    cuerpo: [
      p('En una causa por abuso sexual infantil, el trabajo de la Unidad Fiscal ANIVI permitió sostener la acusación con una valoración integral de los elementos probatorios incorporados durante el juicio.',
        'Durante el debate, una médica legista explicó que, desde el punto de vista científico, pueden existir accesos carnales sin que queden secuelas físicas visibles con el paso del tiempo. El aporte técnico permitió contextualizar la evidencia médica y explicar sus alcances ante el Tribunal.',
        'La fiscal coordinadora de ANIVI, Valentina Bucciarelli, destacó la importancia de que el Tribunal respaldara el criterio técnico de los profesionales forenses. El fallo consideró el relato de la víctima, los indicadores psicológicos y la evidencia científica presentada por especialistas. La resolución pone de relieve la importancia de un abordaje especializado y de la valoración conjunta de la prueba en los procesos por delitos contra la integridad sexual de niñas, niños y adolescentes.',
        'ANIVI brinda asistencia y recibe denuncias las 24 horas, los 365 días del año. Para comunicarse, está disponible el teléfono <strong>0264 427-5493</strong>.')
    ].join('\n')
  },
  {
    slug: 'grooming-coordinada', cat: 'relevantes', unidad: 'UFI ANIVI', etiqueta: 'Caso relevante · Grooming',
    titulo: 'Una investigación coordinada permitió identificar y condenar a un acusado de grooming y tenencia de material de abuso sexual infantil',
    bajada: 'La causa se inició a partir de una alerta internacional y requirió análisis digital y cooperación entre jurisdicciones.',
    cuerpo: [
      p('La investigación comenzó tras una alerta internacional emitida por Instagram/Meta ante el Centro Nacional para Niños Desaparecidos y Explotados (NCMEC), organismo especializado en delitos contra niñas, niños y adolescentes en entornos digitales. La denuncia advertía sobre conductas compatibles con grooming.',
        'A partir del análisis de direcciones IP, registros digitales, correos electrónicos, datos telefónicos e información aportada por plataformas tecnológicas, la Fiscalía logró identificar al sospechoso, que residía en la localidad de 9 de Julio, provincia de Buenos Aires.',
        'Según la investigación, el imputado contactaba a menores a través del videojuego Free Fire y luego trasladaba las conversaciones a Instagram, donde realizaba videollamadas de contenido sexual y solicitaba imágenes.',
        'El trabajo articulado entre el Ministerio Público de San Juan y el de Buenos Aires permitió concretar un allanamiento en territorio bonaerense. Se detuvo al imputado, se secuestraron dispositivos electrónicos y se detectó material de abuso sexual infantil. Después, el acusado fue trasladado a San Juan.',
        'En audiencia se formalizó la investigación por grooming y tenencia de material de abuso sexual infantil (MASI). Luego se homologó un acuerdo de juicio abreviado, que concluyó con una condena de <strong>2 años y 6 meses de prisión condicional</strong>.',
        'El caso refleja la importancia del trabajo conjunto entre jurisdicciones, el uso de herramientas tecnológicas y la intervención especializada para investigar delitos digitales.')
    ].join('\n')
  },
  {
    slug: 'asalto-rivadavia', cat: 'relevantes', unidad: 'UFI Delitos contra la Propiedad', etiqueta: 'Caso relevante · UFI Delitos contra la Propiedad',
    titulo: 'Una investigación permitió detener a seis hombres y obtener condenas por un violento asalto en Rivadavia',
    bajada: 'La investigación avanzó desde las detenciones hasta las condenas de todos los involucrados, dictadas en menos de cuatro meses.',
    cuerpo: [
      p('El 2 de abril de 2026, seis hombres con indumentaria policial ingresaron violentamente a una vivienda de Rivadavia al grito de «¡Abran, Policía!». Tras reducir a las personas presentes con armas de fuego y fuerza física, sustrajeron dinero en efectivo, teléfonos celulares y electrodomésticos, entre otros elementos. Al escapar, efectuaron un disparo que impactó en la fachada del domicilio.',
        'La alerta inmediata de las víctimas y el seguimiento satelital de uno de los celulares sustraídos permitieron ubicar a los sospechosos en el barrio Manantiales, en Capital. Con la orden judicial de allanamiento, la UFI Delitos contra la Propiedad y las brigadas policiales lograron detener a los seis implicados y secuestrar elementos vinculados con el hecho.',
        'El 4 de abril, a dos días del asalto, se realizó la primera audiencia ante el juez de Garantías. El 29 de julio de 2026 se dictó la condena del último de los implicados.',
        'Entre las condenas hubo penas de <strong>6 años, 6 años y 8 meses y 3 años de prisión efectiva, y penas de 3 años y 6 meses de prisión condicional</strong>, según la responsabilidad determinada en cada caso.',
        'La causa muestra el trabajo articulado entre el Ministerio Público Fiscal y la Policía de San Juan, desde la intervención inicial hasta las resoluciones judiciales.')
    ].join('\n')
  },
  {
    slug: 'escaneo-iris', cat: 'relevantes', unidad: 'UFI Delitos contra la Propiedad', etiqueta: 'Caso relevante · UFI Delitos contra la Propiedad',
    titulo: 'Una investigación inédita permitió desarticular una maniobra de fraude vinculada al escaneo ilegal de iris',
    bajada: 'La Unidad obtuvo la primera condena efectiva del país por maniobras fraudulentas vinculadas al escaneo ilegal de iris y la sustracción de datos personales.',
    cuerpo: [
      p('La Unidad Fiscal de Delitos contra la Propiedad obtuvo un fallo inédito a nivel nacional en una investigación por violación de secretos y de la privacidad y estafa.',
        'La pesquisa permitió desarticular una operatoria que captaba a personas en situación de vulnerabilidad económica y social para obtener ilegalmente sus datos biométricos y personales. Los encuentros se realizaban en distintos puntos de la provincia, principalmente en Rawson y zonas alejadas, bajo la promesa de un supuesto escaneo de iris para una empresa internacional.',
        'A cambio de aproximadamente $10.000, las personas entregaban información sensible y datos biométricos. La investigación determinó que los responsables no tenían vínculo con la empresa mencionada y que utilizaban las cuentas generadas para realizar maniobras fraudulentas.',
        'El caso constituye un antecedente judicial pionero en Argentina por el uso ilegal de datos biométricos y herramientas tecnológicas en delitos contra la privacidad y el patrimonio.')
    ].join('\n')
  },
  {
    slug: 'revocacion-condicional', cat: 'relevantes', unidad: 'UFI Genérica', etiqueta: 'Caso relevante · UFI Genérica',
    titulo: 'La investigación de la UFI Genérica permitió revocar una condena condicional y obtener una pena de prisión efectiva',
    bajada: 'Un hombre fue condenado por quebrantamiento de pena, luego de incumplir la inhabilitación para conducir que se le había impuesto en una causa anterior.',
    cuerpo: [
      p('La investigación se inició a partir de una denuncia que advertía que un hombre había vuelto a conducir, pese a tener una inhabilitación vigente. La prohibición formaba parte de una condena anterior por un homicidio culposo ocurrido en un siniestro vial en febrero de 2025.',
        'En aquella causa había recibido una pena de tres años de prisión de ejecución condicional y ocho años de inhabilitación especial para conducir. En diciembre de ese mismo año fue registrado mientras circulaba en una motocicleta, lo que dio origen a una nueva investigación.',
        'La UFI Genérica, con intervención del fiscal José Plaza y los ayudantes fiscales Jorge Sánchez y Luciana Tello, reunió los elementos necesarios para avanzar con la acusación. La causa se resolvió mediante un acuerdo de juicio abreviado, homologado por el juez de Garantías Alberto Caballero. El hombre fue condenado a dos meses de prisión efectiva por quebrantamiento de pena. Además, se revocó la condicionalidad de la condena anterior y se unificaron ambas penas en <strong>tres años y dos meses de prisión de cumplimiento efectivo</strong>.',
        'El caso evidencia la importancia de investigar el incumplimiento de las decisiones judiciales y de sostener la intervención fiscal más allá de la condena inicial.')
    ].join('\n')
  }
];
