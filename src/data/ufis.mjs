// Fichas de las Unidades Fiscales. Fuente: documento "Propuesta web - Ideas" del Ministerio y
// resoluciones FG 4092/21, 4619/23 y 4797/24.
// Contactos y equipos fiscales: documentos «Dirección y contacto UFI» y «Página web MPF» (matriz de contenidos, noviembre de 2026).
const EDIF = 'Edificio 25 de Mayo: Rivadavia Este 473, 1.° piso, Ciudad de San Juan';
const EQUIPO = 'Fiscales, ayudantes fiscales, policía en función judicial y equipos profesionales.';
const G24 = 'Guardia activa las 24 horas, los 365 días del año';

export const UFIS = [
  {
    slug: 'cavig', tels: [['Despachos urgentes', '264 444-2478'], ['Oficina de enlace', '264 415-1570'], ['Oficina de enlace', '264 417-8438']], correo: 'uficavig@jussanjuan.gov.ar', coordinadores: ['Dr. Alberto Miguel Ramón Martínez', 'Dra. Claudia Ruiz Carignano'], fiscales: ['Dr. Leonardo Raúl Arancibia', 'Dra. Alejandra Verónica Bazán', 'Dr. Eduardo Alejandro Martínez Yanzón', 'Dr. Mario Alejandro Panetta Soppelsa', 'Dra. Adriana Elizabeth Ginestar', 'Dra. Naida Florencia Pons Belmonte', 'Dr. Nicolás Eduardo Alvo López'],
    video: 'SA-Ia5WUMQg', corto: 'UFI CAVIG', nombre: 'UFI CAVIG: Centro de Abordaje de Violencia Intrafamiliar y de Género',
    resumen: 'Violencia familiar, de género y delitos sexuales contra personas adultas',
    claves: 'violencia genero pareja expareja familia golpes amenazas perimetral restriccion abuso sexual mayor',
    intro: 'Interviene de manera urgente ante situaciones de violencia intrafamiliar y de género para dar protección inmediata, frenar el riesgo e investigar a quienes agreden.',
    investiga: ['Agresiones, amenazas, lesiones o maltrato dentro del grupo familiar, por parejas o exparejas.', 'Delitos cometidos en contexto de violencia de género.', 'Incumplimiento de medidas de protección, como la prohibición de acercamiento.', 'Delitos contra la integridad sexual de personas mayores de edad.'],
    secciones: [
      { t: 'Cómo te atienden', p: 'Para que no tengas que ir de una oficina a otra, la respuesta judicial, médica y social se concentra en un mismo lugar.', items: ['Atención interdisciplinaria inmediata: abogacía, psicología, medicina y trabajo social.', 'Medidas urgentes de resguardo para vos y para tus hijas e hijos.', 'Coordinación con la Dirección de Género para asistencia social y apoyo posterior.'] },
      { t: 'Cómo hacer una denuncia', items: ['Presentate en la sede a cualquier hora del día o de la noche.', 'O andá a la comisaría más cercana: tiene el deber de dar intervención urgente a la fiscalía de turno.'] }
    ],
    servicios: [['shield', 'Medidas de protección urgentes', 'Para vos y para tus hijas e hijos, desde el primer momento.'], ['users', 'Atención en un solo lugar', 'Abogacía, psicología, medicina y trabajo social.'], ['compass', 'Centro de derivación', 'Si lo que te pasa no es un delito, te derivan a la oficina que corresponde: de la mujer, de género, de adultos mayores u otras.'], ['scale', '¿Denuncia o solicitud de protección?', 'Son dos caminos distintos y podés iniciar los dos aquí.', 'ciudadania.html#denuncia-proteccion']],
    docs: [],
    faq: [['¿Necesito pruebas para denunciar?', 'No hace falta tener todas las pruebas. Si tenés mensajes, audios o fotos, conservalos y no los borres.'], ['¿Puedo ir a cualquier hora?', 'Sí. La UFI funciona las 24 horas, todos los días del año.']],
    sede: 'Rivadavia Oeste 425, esquina Av. Alem, Ciudad de San Juan', sedeCorta: 'Rivadavia Oeste 425, Capital', horario: G24, quienes: EQUIPO + ' Profesionales de psicología, medicina y trabajo social.'
  },
  {
    slug: 'anivi', tels: [['Sede Rivadavia', '421-5930'], ['Sede Rivadavia', '264 488-9924'], ['Sede Av. Córdoba', '427-5493']], correo: 'ufianivi@jussanjuan.gov.ar', coordinadores: ['Dra. Valentina Bucciarelli Debrevi', 'Dr. Raúl José Iglesias Galante'], fiscales: ['Dra. Ingrid Celina Schott Moreno', 'Dra. Andrea Viviana Insegna', 'Dr. Roberto Mallea Marcucci', 'Dr. Duilio Alberto Ejarque Oribe'],
    video: 'kLB5WRoa6aY', corto: 'UFI ANIVI', nombre: 'UFI ANIVI: Centro Judicial de Abordaje Integral de Niños, Niñas y Adolescentes Víctimas',
    resumen: 'Delitos sexuales contra niñas, niños, adolescentes y personas con capacidad restringida',
    claves: 'nino nina adolescente menor grooming masi abuso escuela capacidad restringida infancia',
    intro: 'Investiga los delitos sexuales cometidos contra personas menores de edad o con capacidad restringida, con protocolos que cuidan su integridad emocional y evitan la revictimización.',
    investiga: ['Delitos contra la integridad sexual de personas menores de 18 años.', 'Delitos contra la integridad sexual de personas con capacidad restringida, sin distinción de edad.', '<strong>Grooming:</strong> acoso o engaño digital de personas adultas hacia menores de edad.', '<strong>MASI:</strong> material de abuso sexual infantil.'],
    secciones: [
      { t: 'Espacios pensados para las infancias', items: ['Salas de entrevista adaptadas: la entrevista se graba para que la víctima declare una sola vez.', 'Gabinete interdisciplinario que acompaña a la familia desde el inicio.', 'Espacio permanente de la Dirección de Niñez, Adolescencia y Familia en el mismo edificio.'] },
      { t: 'Protocolos y programas', items: ['Protocolo «Ángel Guardián»: articulación con establecimientos educativos.', 'Convenio «Te Cuidamos»: asistencia psicológica urgente, junto al Colegio de Psicólogos.', 'Protocolo de ámbito escolar con el Ministerio de Educación y las fuerzas de seguridad.'] }
    ],
    servicios: [['child', 'Entrevista en sala adaptada', 'Se graba para que la niña, el niño o el adolescente declare una sola vez.'], ['users', 'Acompañamiento a la familia', 'Gabinete interdisciplinario desde el inicio.'], ['building', 'Orientación a escuelas', 'Cómo actuar ante una sospecha y cómo hacer una denuncia preventiva.', 'instituciones.html#escuelas'], ['shield', 'Prevención del grooming', 'Etapas, señales de alerta y qué no borrar.', 'prevencion.html#grooming']],
    docs: [],
    faq: [['¿Qué hago si un niño me cuenta algo?', 'Escuchá sin culpar, no borres mensajes ni confrontes a nadie, y denunciá el mismo día.'], ['¿Va a tener que declarar varias veces?', 'No. La entrevista se graba para que declare una sola vez y no deba repetir su testimonio en el juicio.']],
    sede: 'Rivadavia Este 620, Ciudad de San Juan', sedes: ['Rivadavia Este 620/628 (entre Güemes y Caseros), Ciudad de San Juan', 'Av. Córdoba Este 452 (entre Jujuy y Aberastain), Ciudad de San Juan'], sedeCorta: 'Rivadavia Este 620, Capital', horario: G24, quienes: EQUIPO + ' Medicina, psicología, psicopedagogía y trabajo social.'
  },
  {
    slug: 'especiales', tels: [['Teléfono', '264 622-2619'], ['Celular oficial', '264 621-1226']], correo: 'ufidelitosesp@jussanjuan.gov.ar', coordinadores: ['Dr. Iván Augusto Grassi', 'Dr. Roberto Andrés Ginsberg Colombero'], fiscales: ['Dr. Francisco Javier Nicolia Heras', 'Dr. Nicolás Gregorio Schiattino', 'Dr. Sebastián Alejandro Gómez García', 'Dr. Adolfo Eduardo Díaz', 'Dr. Francisco Javier Pizarro'],
    video: 'odfp6fD91eM', corto: 'UFI Delitos Especiales', nombre: 'UFI Delitos Especiales',
    resumen: 'Homicidios, siniestros viales graves y delitos de funcionarios públicos',
    claves: 'homicidio muerte siniestro vial choque atropello funcionario publico corrupcion cohecho tortura secuestro extorsion',
    intro: 'Investiga hechos de alta gravedad o complejidad institucional que afectan la vida, la seguridad pública o el funcionamiento del Estado.',
    investiga: ['Homicidios y siniestros viales con víctimas fatales o lesiones gravísimas.', 'Robos seguidos de muerte, incendios u otros estragos con resultado de muerte.', 'Delitos de funcionarios públicos y contra la administración pública.', 'Apremios ilegales, vejaciones y torturas.', 'Privación de la libertad, secuestros y extorsiones.'],
    secciones: [{ t: 'Cómo trabaja', items: ['Sus fiscales intervienen de inmediato en el lugar del hecho.', 'Dirige el levantamiento de evidencia científica y las tareas periciales complejas.', 'Protocolo de actuación contra la tortura (Resolución FG N.° 4211/21).'] },
      { t: 'Prevención e investigación de la tortura y los malos tratos', p: 'El Ministerio Público Fiscal se compromete a investigar todo caso de tortura, malos tratos o trato cruel, inhumano o degradante que ocurra en contextos de encierro, y a proteger a quienes lo denuncian. La Resolución FG N.° 4211/21 establece tres medidas:', items: ['<strong>Un protocolo para investigar,</strong> de aplicación obligatoria: cada caso se investiga sin demora, de manera completa e imparcial.', '<strong>Un registro de casos</strong> de tratos crueles, inhumanos o degradantes, a cargo de los fiscales coordinadores de esta Unidad. Incluye los hechos ocurridos en comisarías, en el Servicio Penitenciario y en establecimientos de internación prolongada.', '<strong>Visitas al Servicio Penitenciario:</strong> la Fiscalía de Ejecución Penal realiza, como mínimo, una inspección por mes.', '<strong>Denunciar sin miedo:</strong> toda persona que haya sufrido malos tratos tiene derecho a denunciarlo sin temor a represalias.'] }],
    servicios: [['pin', 'Intervención en el lugar del hecho', 'Los fiscales dirigen la escena y las pericias.'], ['users', 'Información a familiares', 'Derecho a saber cómo avanza la investigación.'], ['shield', 'Denuncias contra funcionarios', 'Cualquier persona puede denunciar un hecho de corrupción o abuso.']],
    docs: [['Resolución FG N.° 4211/21: protocolo de actuación contra la tortura', 'res-fg-4211-2021.pdf'], ['Resolución FG N.° 4092/21: creación de la Unidad', 'res-fg-4092-2021.pdf']],
    efectos: true,
    faq: [['¿Quién puede denunciar a un funcionario público?', 'Cualquier persona que conozca el hecho.'], ['Soy familiar de una víctima, ¿me informan?', 'Sí. Tenés derecho a recibir información clara sobre el avance del caso.']],
    sede: EDIF, sedeCorta: 'Edificio 25 de Mayo, Capital', horario: G24, quienes: EQUIPO
  },
  {
    slug: 'flagrancia', tels: [['Oficina de enlace, notificaciones a víctimas', '264 661-8443']], correo: 'ufiflagrancia@jussanjuan.gov.ar', coordinadores: ['Dr. Francisco Bruno Micheltorena Ponzo', 'Dra. Virginia Andrea Branca'], fiscales: ['Dr. Fernando José Bonomo', 'Dr. Cristian Alberto Gerarduzzi', 'Dra. Claudia Yanina Galante'],
    video: 'qTF6s0YsrDY', corto: 'UFI Flagrancia', nombre: 'UFI Flagrancia',
    resumen: 'Delitos con el presunto autor aprehendido en el momento del hecho, momentos después, en persecución o con rastros que hagan presumir su participación',
    claves: 'flagrancia detenido aprehendido momento robo agarraron policia in fraganti',
    intro: 'Interviene en hechos delictivos cuando la persona sospechosa es aprehendida de manera inmediata, mientras comete el delito o en instantes posteriores.',
    tituloInvestiga: '¿Qué es la UFI Flagrancia?',
    introInvestiga: 'Aplica un procedimiento caracterizado por la rapidez: la investigación preliminar, las medidas cautelares y la sentencia se resuelven en audiencias orales frente al Juez de Garantías, en cuestión de horas o pocos días.',
    subInvestiga: 'Actúa cuando hay una aprehensión en alguno de estos supuestos',
    investiga: ['La persona es sorprendida en el momento mismo de cometer el hecho o en grado de tentativa.', 'Es aprehendida por la Policía durante el hecho o inmediatamente después.', 'Es interceptada con armas, efectos del hecho o rastros evidentes que demuestran su participación inmediata en el delito.'],
    secciones: [{ t: 'Delitos frecuentes', p: 'Robos, hurtos, portación o tenencia ilegítima de armas de fuego, agresiones, daños a la propiedad o resistencia a la autoridad.' }, { t: 'Cómo puede terminar el caso', items: ['<strong>Juicio abreviado:</strong> acuerdos de condena efectiva o condicional, dictados en la misma audiencia tras la aceptación de responsabilidad del imputado.', '<strong>Suspensión del juicio a prueba (probation):</strong> reglas de conducta, tareas comunitarias o reparación del daño a la víctima, para solucionar el conflicto sin llegar a una condena.', '<strong>Juicio oral sumarísimo:</strong> juicio público inmediato, si no hay una salida alternativa.'] }],
    servicios: [['clock', 'Respuesta rápida', 'La prueba se recolecta en el momento y se inicia el procedimiento de flagrancia, con una resolución promedio de 72 horas.'], ['calendar', 'Aviso de audiencias a la víctima', 'Te informan cuándo y dónde se resuelve tu caso.'], ['scale', 'Soluciones alternativas explicadas', 'Qué significa un acuerdo o una suspensión del juicio.', 'soluciones-alternativas.html']],
    docs: [['Resolución FG N.° 4092/21: creación de la Unidad', 'res-fg-4092-2021.pdf']],
    faq: [['¿Cuánto tarda?', 'Son procesos judiciales con una resolución promedio de 72 horas.'], ['¿Tengo que ir a la fiscalía?', 'Te pueden contactar para tomar tu declaración o informarte de las audiencias.']],
    sede: 'Maipú Este 464, Ciudad de San Juan', sedeCorta: 'Maipú Este 464, Capital', horario: 'Guardias permanentes las 24 horas', quienes: EQUIPO
  },
  {
    slug: 'propiedad', tels: [['Despachos urgentes', '264 524-7547']], correo: 'ufidelitospropiedad@jussanjuan.gov.ar', coordinadores: ['Dra. Claudia Alejandra Salica', 'Dr. Cristian Ariel Catalano'], fiscales: ['Dr. Juan Manuel Gálvez', 'Dr. Cristian Alberto Gerarduzzi', 'Dr. Miguel Ángel Gay', 'Dra. María Paula Arredondo Morando', 'Dr. Leonardo Nelson Villalba', 'Dra. María Paula Carena'],
    video: 'jgvg8FOPoyU', corto: 'UFI Delitos contra la Propiedad', nombre: 'UFI Delitos contra la Propiedad',
    resumen: 'Robos, hurtos y encubrimiento',
    claves: 'robo hurto encubrimiento celular moto entradera asalto me robaron bicicleta casa',
    intro: 'Concentra la investigación de los hechos que atentan contra el patrimonio y los bienes de las personas y familias sanjuaninas.',
    investiga: ['Robos simples y agravados, con fuerza o con violencia.', 'Hurtos simples y calificados.', 'Encubrimiento.', 'No interviene si hubo una muerte: ese caso corresponde a Delitos Especiales.'],
    secciones: [{ t: 'Cómo se organiza', p: 'Es una Unidad con un gran caudal de denuncias, lo que exige una organización específica.', items: ['<strong>Área de despachos urgentes,</strong> en contacto permanente con la Unidad de Abordaje Territorial y la Policía, casi en tiempo real.', '<strong>Departamento de análisis estratégico,</strong> dedicado a los hechos con autores desconocidos.', '<strong>Siete equipos fiscales,</strong> abocados a los turnos semanales, la gestión de legajos y la litigación.'] }, { t: 'Tecnología compartida para investigar más rápido', p: 'El Ministerio Público Fiscal y la Secretaría de Estado de Seguridad y Orden Público comparten las herramientas tecnológicas de la seguridad pública.', items: ['<strong>Las cámaras del CISEM se revisan sin demora:</strong> ante un robo en la vía pública, el equipo fiscal consulta las grabaciones y sigue el recorrido de los sospechosos.', '<strong>La información llega completa desde el inicio</strong> al legajo fiscal digital.', '<strong>Los objetos recuperados se pueden rastrear,</strong> lo que facilita devolverlos a sus dueños.', '<strong>Los datos se protegen:</strong> se comparte solo lo necesario, cada acceso queda registrado y ninguna decisión con efectos jurídicos se toma de forma automática.'] }, { t: 'Recuperar lo robado', items: ['Trabaja con brigadas de investigación para rastrear la venta de objetos robados.', 'Promueve allanamientos y secuestros para devolver los bienes a sus dueños.', 'Guardá facturas, fotos o el número IMEI: ayudan a demostrar que es tuyo.'] }],
    servicios: [['search', 'Rastreo de bienes robados', 'Junto a las brigadas de investigación.'], ['file', 'Qué guardar para reclamar', 'Facturas, fotos, número de serie o IMEI.'], ['users', 'Si te citan como testigo', 'Qué esperar y qué llevar.', 'ciudadania.html#despues']],
    docs: [['Resolución FG N.° 4797/24: creación de la Unidad', 'res-fg-4797-2024.pdf']],
    efectos: true,
    faq: [['¿Dónde encuentro el IMEI de mi celular?', 'En la caja del teléfono o marcando *#06#.'], ['¿Me devuelven lo que recuperan?', 'Cuando se recupera un objeto, la UFI indica cómo pedir su devolución.']],
    sede: EDIF + ' (ala Norte)', sedeCorta: 'Edificio 25 de Mayo, Capital', horario: G24, quienes: EQUIPO
  },
  {
    slug: 'informaticos', tels: [['Mesa de entradas', '264 604-7826'], ['Celular de notificaciones', '264 527-6147']], correo: 'ufidelitosinformaticos@jussanjuan.gov.ar', coordinadores: ['Dr. Pablo Francisco Martín Fernández', 'Dr. Eduardo Gallastegui Malla'], fiscales: ['Dr. Guillermo Alberto Heredia', 'Dr. Atilio Sebastián Yanardi', 'Dr. Ricardo Mariano Juárez Prieto'],
    video: 'KOalFYIAnMc', corto: 'UFI Delitos Informáticos y Estafas', nombre: 'UFI Delitos Informáticos y Estafas',
    resumen: 'Estafas virtuales, fraudes y delitos en entornos digitales',
    claves: 'estafa virtual fraude phishing transferencia billetera banco tarjeta cuenta hackeada cheque whatsapp',
    intro: 'Investiga delitos económicos y conductas ilícitas en entornos virtuales, redes sociales y plataformas electrónicas, con apoyo de peritos informáticos.',
    investiga: ['Estafas virtuales, falsos premios, suplantación de identidad y engaños telefónicos.', 'Vaciamiento de cuentas bancarias y billeteras virtuales.', 'Defraudaciones con tarjetas de crédito y débito.', 'Uso fraudulento de cheques.'],
    secciones: [
      { t: 'Si fuiste víctima de una estafa virtual', items: ['<strong>No borres nada:</strong> guardá chats, capturas donde se vean el número o el perfil y la fecha, y los comprobantes.', '<strong>Anotá</strong> los alias, CBU, CVU, enlaces o nombres de usuario que te hayan dado.', '<strong>Avisá a tu banco o billetera:</strong> pedí el bloqueo urgente de la transferencia o de tus tarjetas.', '<strong>Denunciá de inmediato:</strong> con los datos de las cuentas a las que fue el dinero.'] },
      { t: 'Investigar en la era digital', p: 'Muchas de las pistas de un delito están en el mundo digital: una transferencia, una línea telefónica o una cuenta en redes sociales. Para obtener esa información, la Unidad trabaja con empresas e instituciones, siempre con pedidos formales y fundados.', items: ['<strong>Sistema financiero y de pagos:</strong> bancos, billeteras virtuales y la cámara que procesa las transferencias electrónicas.', '<strong>Telefonía, redes sociales y mensajería.</strong>', '<strong>Plataformas digitales:</strong> correo electrónico, almacenamiento en la nube, aplicaciones de citas y plataformas de criptomonedas.', '<strong>Siempre dentro de la ley:</strong> cuanto más se involucra la privacidad de una persona, mayores son los requisitos legales para acceder a sus datos.'] },
      { t: 'Prevención', p: 'Programa «Modo ON»: charlas y talleres en escuelas secundarias, junto al Ministerio de Educación, sobre grooming y estafas virtuales.' }
    ],
    servicios: [['alert', 'Qué hacer en la primera hora', 'Bloqueo de cuentas y preservación de la evidencia.'], ['monitor', 'Peritos informáticos', 'Análisis de dispositivos, cuentas y transferencias.'], ['shield', 'Programa «Modo ON»', 'Talleres sobre grooming y estafas en escuelas secundarias.', 'prevencion.html#estafas']],
    docs: [['Resolución FG N.° 4797/24: creación de la Unidad', 'res-fg-4797-2024.pdf']],
    faq: [['¿Recupero mi dinero si denuncio?', 'Depende de cada caso. Avisar rápido al banco y denunciar enseguida aumenta las posibilidades.'], ['¿Sirve denunciar si fue poco dinero?', 'Sí. Muchas estafas se repiten y cada denuncia ayuda a investigar.']],
    sede: EDIF + ' (ala Norte)', sedeCorta: 'Edificio 25 de Mayo, Capital', horario: G24, quienes: EQUIPO + ' Peritos informáticos.'
  },
  {
    slug: 'generica', tels: [['Oficina de enlace', '264 443-0633'], ['Oficina de enlace', '264 621-1804']], correo: 'ufigenerica@jussanjuan.gov.ar', coordinadores: ['Dra. Daniela Alejandra Pringles Pinazo', 'Dr. Ignacio Antonio Achem'], fiscales: ['Dr. José Tomás Plaza', 'Dr. Daniel Alejandro Mattar Sabio', 'Dr. Gabriel Adrián Riveros'],
    video: '85u0Dqr7n88', corto: 'UFI Genérica', nombre: 'UFI Genérica',
    resumen: 'Lesiones leves, amenazas, usurpaciones, daños y personas desaparecidas',
    claves: 'lesiones amenazas vecinos pelea usurpacion terreno dano danos desaparecida extraviada san juan te busca',
    intro: 'Recibe e investiga los delitos que no forman parte de la competencia de otra fiscalía temática, para que ningún conflicto penal quede desatendido.',
    investiga: ['Lesiones leves y agresiones fuera de contextos familiares o de género.', 'Amenazas, intimidaciones y coacciones.', 'Usurpaciones de terrenos o viviendas.', 'Daños a bienes muebles o inmuebles.', 'Delitos de leyes especiales que no involucren a funcionarios públicos.'],
    secciones: [{ t: 'Programa «San Juan te Busca»', p: 'Es el programa provincial para encontrar a personas desaparecidas o extraviadas. Los operativos están a cargo de la Sección de Coordinación de Búsqueda y Rescate de Personas de la Policía de San Juan. El Ministerio Público interviene para resguardar los derechos de la persona buscada e investigar si detrás de la desaparición hay un delito.', items: ['<strong>No hay que esperar para denunciar:</strong> ninguna norma obliga a esperar 12 o 24 horas. La búsqueda empieza cuando se informa la situación.', '<strong>Cómo se inicia:</strong> con una llamada al 911, una denuncia en cualquier comisaría, un pedido de otra provincia o un oficio de un juzgado.', '<strong>Dirigir la investigación:</strong> el fiscal la conduce cuando hay indicios de que la persona puede ser víctima de un delito.', '<strong>Autorizar la difusión:</strong> si la persona no aparece en los primeros dos o tres días, el fiscal puede autorizar que su fotografía se publique y el pedido se extiende a todo el país.', '<strong>Proteger a niñas, niños y adolescentes:</strong> intervienen el fiscal y las Asesorías Oficiales, junto con la Dirección de Niñez, Adolescencia y Familia.', '<strong>Cuando la persona aparece:</strong> si no hubo delito, la situación queda en el ámbito privado y familiar; si se detecta un delito, continúa la investigación penal.'] }],
    servicios: [['search', 'Programa «San Juan te Busca»', 'Búsqueda inmediata de personas desaparecidas o extraviadas.'], ['users', 'Conflictos entre particulares', 'Lesiones leves, amenazas y usurpaciones.'], ['scale', 'Soluciones alternativas', 'Cuándo un conflicto puede resolverse con un acuerdo.', 'soluciones-alternativas.html']],
    docs: [['Resolución FG N.° 4797/24: creación de la Unidad', 'res-fg-4797-2024.pdf']],
    efectos: true,
    faq: [['¿Hay que esperar para denunciar una desaparición?', 'No. Podés denunciar de inmediato: llamá al 911 o acercate a la comisaría más cercana.'], ['Tengo un problema con un vecino, ¿es un delito?', 'Si no estás seguro, usá la herramienta «¿Dónde acudo?» o acercate a preguntar.']],
    sede: EDIF + ' (ala Norte)', sedeCorta: 'Edificio 25 de Mayo, Capital', horario: G24, quienes: EQUIPO
  },
  {
    slug: 'norte', tels: [['Celular de turno', '264 580-9423'], ['Oficina de enlace', '264 483-5306']], correo: 'ufidelnorte@jussanjuan.gov.ar', coordinadores: [], fiscales: ['Dr. Alfredo Aballay Sohar (Fiscalía N.° 1)', 'Dr. Gastón Mateo Salvio (Fiscalía N.° 2)'],
    video: 'h1-kTPgsKks', corto: 'UFI del Norte', nombre: 'UFI del Norte: Jáchal e Iglesia',
    resumen: 'Todos los delitos ocurridos en Jáchal e Iglesia',
    claves: 'jachal iglesia norte segunda circunscripcion',
    intro: 'Descentraliza el servicio en el norte provincial, para que quienes viven en Jáchal e Iglesia no tengan que trasladarse a la Ciudad de San Juan.',
    investiga: ['Violencia intrafamiliar y de género.', 'Delitos contra la integridad sexual.', 'Delitos contra la propiedad y procedimientos de flagrancia.', 'Delitos especiales, homicidios y estafas.'],
    secciones: [{ t: 'Presencia en el territorio', items: ['A diferencia de las fiscalías de Capital, tiene competencia plena sobre todos los delitos de su jurisdicción.', 'Equipo interdisciplinario permanente en su propia sede.', 'Espacio de atención en el Juzgado de Paz de Iglesia, para evitar el viaje hasta Jáchal.'] }],
    servicios: [['scale', 'Competencia plena', 'Atiende todos los delitos de Jáchal e Iglesia.'], ['pin', 'Atención en Iglesia', 'Espacio de atención en el Juzgado de Paz, para no viajar hasta Jáchal.'], ['users', 'Asesorías del Norte', 'Área tutelar en la misma circunscripción.', 'asesorias.html#segunda'], ['compass', 'Distancias y visitas', 'Cómo llegar desde cada localidad.', 'sedes.html#norte']],
    docs: [['Resolución FG N.° 4619/23: Sistema Acusatorio en la Segunda Circunscripción', 'res-fg-4619-2023.pdf']],
    faq: [['Vivo en Iglesia, ¿tengo que ir a Jáchal?', 'No necesariamente: hay un espacio de atención en el Juzgado de Paz de Iglesia.'], ['¿Atiende a cualquier hora?', 'Sí, con guardia activa las 24 horas.']],
    sede: 'Av. San Martín 622, San José de Jáchal (Segunda Circunscripción Judicial)', sedeCorta: 'San José de Jáchal', horario: G24, quienes: EQUIPO + ' Medicina, psicología y trabajo social.'
  }
];

export const UAT = { nombre: 'Unidad de Abordaje Territorial (UAT)' };
