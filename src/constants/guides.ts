export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  steps?: string[];
  note?: string;
};

export type Guide = {
  slug: string;
  /** Slug de la página de servicio desde la que se enlaza esta guía. */
  serviceSlug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Respuesta directa: exactamente dos oraciones. */
  lead: string;
  /** Resumen corto para el índice. */
  summary: string;
  sections: GuideSection[];
};

/** Fecha de publicación y última modificación del contenido (ISO 8601, solo fecha). */
export const GUIDES_DATE = '2026-12-15';

export const guidesDisclaimer =
  'Esta guía es orientación general y no sustituye la revisión de tu caso. Las leyes, reglas y plazos pueden cambiar: confirma siempre con el documento que recibiste y con la normativa vigente.';

export const guidesIndex = {
  slug: 'guias',
  h1: 'Guías fiscales, contables y legales para Tlalnepantla de Baz',
  metaTitle: 'Guías fiscales, contables y legales | Cirilo Reyes',
  metaDescription:
    'Guías en lenguaje claro sobre requerimientos del SAT, contabilidad, nómina, dictamen IMSS e INFONAVIT y constitución de empresas en Tlalnepantla.',
  lead: 'Estas guías responden, en lenguaje claro, las dudas más comunes de personas físicas y empresas de Tlalnepantla de Baz y el Estado de México. Cada una empieza con la respuesta directa y termina con los pasos para atender tu caso con el despacho.'
};

export const guides: Guide[] = [
  {
    slug: 'requerimiento-sat-tlalnepantla',
    serviceSlug: 'fiscal',
    h1: '¿Qué hacer si el SAT te envía un requerimiento o una carta invitación?',
    metaTitle: 'Requerimiento del SAT en Tlalnepantla: qué hacer',
    metaDescription:
      'Qué hacer ante un requerimiento o carta invitación del SAT en Tlalnepantla: diferencias, plazos, Buzón Tributario y errores a evitar.',
    lead: 'Si el SAT te envía un requerimiento, no lo ignores: es un acto formal con plazo para responder, y lo primero es abrir el documento, leer qué pide y calcular la fecha límite. Una carta invitación, en cambio, es un aviso para aclarar o corregir de forma voluntaria una posible inconsistencia, pero conviene atenderla antes de que se convierta en requerimiento.',
    summary:
      'Diferencia entre requerimiento y carta invitación, cómo se cuentan los plazos, qué es el Buzón Tributario y qué errores evitar.',
    sections: [
      {
        heading: 'Requerimiento y carta invitación: la diferencia',
        paragraphs: [
          'La carta invitación es una comunicación del SAT que señala una posible diferencia en tu información (por ejemplo, entre lo que declaraste y lo que consta en los CFDI) y te invita a aclararla o corregirla de forma voluntaria. Por sí sola no es un acto de fiscalización, pero indica que la autoridad ya detectó el punto.',
          'El requerimiento es un acto formal de la autoridad fiscal: te pide presentar declaraciones, información, documentos o aclaraciones dentro de un plazo. Ignorarlo puede traer multas y otras actuaciones de la autoridad, que se tratan conforme al Código Fiscal de la Federación (CFF).'
        ]
      },
      {
        heading: 'Qué hacer, paso por paso',
        steps: [
          'Abre y guarda el documento completo: número de oficio, autoridad que lo emite, fecha de notificación y lo que solicita.',
          'Identifica si es carta invitación o requerimiento, y qué impuesto, periodo y obligación toca.',
          'Calcula la fecha límite con el documento en mano (ver la siguiente sección).',
          'Reúne el soporte: CFDI, estados de cuenta, contratos, declaraciones y papeles de trabajo del periodo.',
          'Revisa antes de responder o pagar: si la diferencia es real, corrígela; si no lo es, acláralo con evidencia.',
          'Responde por el medio que indique la autoridad (normalmente el portal del SAT con tu e.firma) y conserva el acuse.'
        ]
      },
      {
        heading: 'Cómo se cuentan los plazos y qué es el Buzón Tributario',
        paragraphs: [
          'El plazo para responder viene en el propio documento. Con fundamento general en el CFF, los plazos expresados en días se cuentan en días hábiles (artículos 12 y 13) y la notificación surte efectos el día hábil siguiente a aquel en que se hace (artículo 135). El conteo exacto depende del tipo de acto y de la fecha en que quedó notificado.',
          'El Buzón Tributario es el medio electrónico por el que el SAT te notifica y por el que puedes responder. Con fundamento general en el artículo 17-K del CFF, el SAT envía un aviso a los medios de contacto que registraste (correo electrónico y teléfono celular) y tienes tres días para abrir el mensaje; si no lo abres, la notificación se considera hecha al cuarto día, contado a partir del día siguiente al envío del aviso.'
        ],
        note: 'Por eso es importante mantener tus medios de contacto actualizados y revisar el Buzón con regularidad: el plazo corre aunque tú no hayas leído el mensaje.'
      },
      {
        heading: 'Errores que conviene evitar',
        items: [
          'Ignorar el documento o esperar al último día para atenderlo.',
          'No abrir el Buzón Tributario o tener correo y teléfono desactualizados.',
          'Presentar una declaración complementaria sin analizar antes qué cambia.',
          'Entregar documentos o información sin revisarlos primero.',
          'Pagar sin verificar el importe, los recargos y su origen.',
          'Compartir tu e.firma o tu contraseña con alguien a quien no puedes identificar.',
          'Responder sin conservar el acuse: sin acuse no hay prueba de que presentaste.'
        ]
      },
      {
        heading: 'Cómo lo atiende el despacho',
        items: [
          'Revisamos el documento contigo e identificamos qué tipo de acto es y qué solicita.',
          'Calculamos los plazos y definimos una fecha interna de entrega con margen.',
          'Integramos el soporte y preparamos la respuesta o la corrección.',
          'Presentamos por el medio que indique la autoridad y te entregamos el acuse.',
          'Te explicamos los pasos siguientes, incluida la defensa fiscal cuando proceda.'
        ],
        note: 'No prometemos resultados: la respuesta depende de los hechos y los documentos de cada caso.'
      }
    ]
  },
  {
    slug: 'contabilidad-nomina-cfdi-tlalnepantla',
    serviceSlug: 'contabilidad',
    h1: 'Contabilidad, nómina y CFDI en Tlalnepantla para personas físicas y PyMEs',
    metaTitle: 'Contabilidad, nómina y CFDI en Tlalnepantla',
    metaDescription:
      'Contabilidad, nómina, CFDI e IMSS para personas físicas RESICO, actividad empresarial y PyMEs en Tlalnepantla y Estado de México.',
    lead: 'Si eres persona física (RESICO o actividad empresarial) o PyME en Tlalnepantla, necesitas contabilidad al día, CFDI de ingresos y de nómina bien timbrados, y cumplir con el IMSS y con el impuesto estatal sobre nómina del Estado de México. Lo más práctico es llevar todo en un solo flujo mensual de facturas, nómina, declaraciones y pagos, para que ninguna fecha límite dependa de que la recuerdes.',
    summary:
      'Qué obligaciones tienes según tu régimen, cómo cuidar tus CFDI y tu nómina, el impuesto sobre nómina del Estado de México y cómo se cotiza.',
    sections: [
      {
        heading: 'Qué necesitas según tu régimen',
        items: [
          'Personas físicas en RESICO: declaraciones mensuales y anual, CFDI por tus ingresos y conservación de tus comprobantes de gastos.',
          'Personas físicas con actividad empresarial y profesional: contabilidad, pagos provisionales mensuales de ISR y de IVA, declaración anual y, según el caso, contabilidad electrónica.',
          'PyMEs (personas morales): contabilidad electrónica, declaraciones mensuales de ISR e IVA, información de operaciones con terceros (DIOT), estados financieros y declaración anual.'
        ],
        note: 'Las obligaciones exactas dependen de tu régimen, de tus ingresos y de si tienes trabajadores, por eso empezamos revisando tu situación.'
      },
      {
        heading: 'CFDI: lo que debe estar en orden',
        items: [
          'Emitir un CFDI por cada ingreso, con los datos correctos del cliente (RFC, nombre, código postal y régimen fiscal).',
          'Emitir complemento de pago cuando cobras en parcialidades o después de facturar.',
          'Cancelar o sustituir comprobantes en tiempo y conforme a las reglas vigentes.',
          'Validar los CFDI que recibes antes de deducirlos: estatus vigente, RFC y forma de pago.',
          'Conservar los archivos XML y su representación impresa del periodo.'
        ]
      },
      {
        heading: 'Nómina e IMSS',
        paragraphs: [
          'Cada pago de nómina debe documentarse con un CFDI de nómina timbrado, con sus percepciones, deducciones y retenciones. Además, tener trabajadores implica obligaciones ante el IMSS y el INFONAVIT.'
        ],
        items: [
          'Alta, modificaciones de salario y baja de cada trabajador ante el IMSS, en los plazos que marca la Ley del Seguro Social.',
          'Cálculo y pago de cuotas obrero-patronales y de aportaciones al INFONAVIT.',
          'CFDI de nómina por cada periodo de pago.',
          'Retención y entero del ISR por sueldos, y declaración anual cuando corresponda.'
        ]
      },
      {
        heading: 'Impuesto sobre nómina en el Estado de México',
        paragraphs: [
          'El Estado de México grava las remuneraciones al trabajo personal mediante el Impuesto sobre Erogaciones por Remuneraciones al Trabajo Personal, conocido como impuesto sobre nóminas. Se calcula sobre lo que pagas por sueldos y otras remuneraciones.',
          'Con fundamento general en el Código Financiero del Estado de México y Municipios, se declara y se paga ante la autoridad fiscal estatal. La tasa, los periodos y las reglas se confirman con la normativa vigente al momento de cada pago.'
        ]
      },
      {
        heading: 'Cómo se cotiza el servicio',
        paragraphs: [
          'No publicamos una tarifa fija, porque el trabajo cambia mucho de un cliente a otro. La cotización se ajusta a lo siguiente:'
        ],
        items: [
          'Volumen mensual de CFDI emitidos y recibidos.',
          'Número de empleados y periodicidad de la nómina.',
          'Régimen fiscal y obligaciones adicionales, como IMSS e impuesto estatal sobre nómina.',
          'Estado inicial de tu contabilidad: si hay rezagos, primero se regulariza.',
          'Alcance: solo declaraciones, o contabilidad integral con estados financieros.'
        ],
        note: 'La primera consulta es sin costo y sin compromiso: con tus datos te damos una cotización a tu medida.'
      }
    ]
  },
  {
    slug: 'dictamen-imss-infonavit-tlalnepantla',
    serviceSlug: 'auditoria',
    h1: 'Auditoría, dictamen fiscal, IMSS e INFONAVIT para patrones en Tlalnepantla',
    metaTitle: 'Dictamen fiscal, IMSS e INFONAVIT en Tlalnepantla',
    metaDescription:
      'Auditoría y dictamen fiscal, IMSS e INFONAVIT para patrones en Tlalnepantla: revisión preventiva, dictamen obligatorio u optativo y entregables.',
    lead: 'Una auditoría o dictamen revisa que tu empresa cumpla bien sus obligaciones fiscales, de IMSS, de INFONAVIT y laborales, y lo firma un Contador Público Autorizado con el registro que exige cada autoridad. Según tu tamaño y tu caso, el dictamen puede ser obligatorio u optativo, y una revisión preventiva te permite corregir antes de que lo detecte una autoridad.',
    summary:
      'Revisión preventiva frente a dictamen obligatorio u optativo, el papel del Contador Público Autorizado y qué recibes al terminar.',
    sections: [
      {
        heading: 'Revisión preventiva o dictamen: cuál necesitas',
        items: [
          'Revisión preventiva: la contratas por iniciativa propia, sin obligación legal, para detectar y corregir diferencias antes de que lo haga una autoridad.',
          'Dictamen obligatorio: la ley lo exige a ciertos contribuyentes y patrones según sus ingresos, activos o número de trabajadores, y debe presentarse en los plazos legales.',
          'Dictamen optativo: si no estás obligado, puedes decidir dictaminar para dar certeza a socios, bancos o clientes; en materia fiscal, conforme al artículo 32-A del CFF.'
        ],
        note: 'Los umbrales y los plazos cambian. Con tus cifras te decimos en qué supuesto estás.'
      },
      {
        heading: 'El papel del Contador Público Autorizado',
        paragraphs: [
          'Quien firma el dictamen debe ser un Contador Público con el registro vigente que exige cada autoridad: ante el SAT, para el dictamen fiscal, y ante el IMSS, para el dictamen de cuotas obrero-patronales.',
          'Su trabajo es revisar con independencia y emitir una opinión profesional sobre lo revisado. No sustituye la obligación de la empresa de cumplir, pero da certeza de dónde estás parado.',
          'Puedes verificar el registro de quien firma: en la sección de credenciales de nuestra página de inicio te explicamos cómo.'
        ]
      },
      {
        heading: 'Qué se revisa: SAT, IMSS, INFONAVIT y STPS',
        items: [
          'SAT: cálculo y pago de impuestos, CFDI, declaraciones y contabilidad.',
          'IMSS: altas, bajas y modificaciones de salario de los trabajadores, y el cálculo de cuotas.',
          'INFONAVIT: aportaciones y descuentos por créditos de los trabajadores.',
          'STPS: documentación laboral, capacitación y condiciones de seguridad e higiene que corresponden a tu giro.'
        ]
      },
      {
        heading: 'Qué recibes al terminar',
        items: [
          'Un informe o dictamen de cumplimiento con los hallazgos.',
          'La lista de diferencias detectadas, con su posible impacto cuando se puede cuantificar.',
          'Recomendaciones ordenadas por prioridad para corregir y evitar que se repitan.',
          'Un resumen ejecutivo para tomar decisiones.'
        ],
        note: 'La duración depende del tamaño de la empresa y de que la información llegue completa y a tiempo.'
      },
      {
        heading: 'Cuándo conviene hacerla',
        items: [
          'Antes de que llegue una revisión, un requerimiento o una visita de la autoridad.',
          'Cuando tu plantilla crece o cambias de régimen.',
          'Antes de vender, buscar un crédito o incorporar un socio.',
          'Cuando hay rotación de personal o cambios de salario que no estás seguro de haber avisado al IMSS.'
        ]
      }
    ]
  },
  {
    slug: 'constituir-empresa-impuestos-tlalnepantla',
    serviceSlug: 'juridico',
    h1: 'Cómo constituir una empresa y llevar sus impuestos en Tlalnepantla de Baz',
    metaTitle: 'Constituir una empresa en Tlalnepantla e impuestos',
    metaDescription:
      'Cómo constituir una empresa en Tlalnepantla de Baz: SAS en línea o S.A. de C.V. ante notario, RFC, e.firma y obligaciones fiscales iniciales.',
    lead: 'Para constituir una empresa en Tlalnepantla de Baz primero eliges el tipo de sociedad: una SAS se constituye en línea y sin notario, mientras que una S.A. de C.V. o una S. de R.L. se formalizan ante notario o corredor público. Después se tramitan el RFC y la e.firma de la sociedad, y desde el primer mes se organizan sus obligaciones fiscales, contables y laborales.',
    summary:
      'SAS en línea frente a S.A. de C.V. o S. de R.L., pasos para constituir, alta de RFC y e.firma, y obligaciones fiscales iniciales.',
    sections: [
      {
        heading: 'SAS en línea o S.A. de C.V. / S. de R.L.: la diferencia práctica',
        items: [
          'SAS (Sociedad por Acciones Simplificada): se constituye en línea con el sistema electrónico de la Secretaría de Economía, sin notario. Es más rápida y sencilla, pero la ley la limita, por ejemplo con un tope de ingresos anuales y con socios que sean personas físicas.',
          'S.A. de C.V. (sociedad anónima de capital variable): se formaliza con escritura ante notario o póliza ante corredor público. Es la opción más flexible si tendrás varios socios, inversionistas o planes de crecimiento.',
          'S. de R.L. (sociedad de responsabilidad limitada): también se formaliza ante notario o corredor público. Los socios responden hasta por su aportación, y la cesión de sus partes sociales suele requerir el consentimiento de los demás socios.'
        ],
        note: 'No hay una opción mejor en abstracto: depende de cuántos socios son, de cuánto vas a facturar, de la inversión que esperas y de lo que te piden tus clientes. Los costos de notario, derechos y honorarios dependen de cada caso.'
      },
      {
        heading: 'Pasos para constituir tu empresa',
        steps: [
          'Define socios, objeto social, capital y quién administrará y representará a la sociedad.',
          'Si vas con notario o corredor público, solicita la autorización de la denominación o razón social ante la Secretaría de Economía.',
          'Formaliza la sociedad: en línea si es SAS, o con escritura ante notario o póliza ante corredor público, y su inscripción en el Registro Público de Comercio.',
          'Tramita el alta en el RFC de la sociedad y su e.firma.',
          'Registra el domicilio fiscal y las actividades económicas, y activa el Buzón Tributario.',
          'Obtén el Certificado de Sello Digital (CSD) para emitir CFDI.',
          'Si vas a contratar personal, registra a la empresa como patrón ante el IMSS y el INFONAVIT.',
          'Según tu giro y la ubicación del local, consulta con el Ayuntamiento de Tlalnepantla de Baz si necesitas licencia de funcionamiento y revisa el uso de suelo.'
        ]
      },
      {
        heading: 'RFC y e.firma de la sociedad',
        paragraphs: [
          'El RFC identifica a la sociedad ante el SAT. Se obtiene con los datos de su constitución y los de su representante legal, y la sociedad queda inscrita con su domicilio fiscal y sus obligaciones.',
          'La e.firma de una persona moral se tramita con cita en el SAT por medio del representante legal, quien necesita su propia e.firma vigente. Con ella se firman trámites y declaraciones, y se obtiene el CSD. Los requisitos vigentes se confirman en el portal del SAT.'
        ]
      },
      {
        heading: 'Obligaciones fiscales iniciales',
        items: [
          'Contabilidad electrónica y su envío periódico al SAT.',
          'Emitir CFDI por todos tus ingresos.',
          'Pagos provisionales mensuales de ISR y declaración mensual de IVA.',
          'Información de operaciones con terceros (DIOT) y declaración anual.',
          'Retenciones y entero de impuestos si pagas sueldos, honorarios o rentas.',
          'Si contratas personal: cuotas IMSS, aportaciones INFONAVIT e impuesto sobre nómina del Estado de México.',
          'Información de socios o accionistas y de beneficiario controlado, y aviso de actualización de datos cuando algo cambie.'
        ]
      },
      {
        heading: 'Cómo te apoyamos',
        items: [
          'Elegimos contigo el tipo de sociedad que mejor se ajusta a tu proyecto.',
          'Coordinamos el trámite de constitución: en línea si es SAS, o con notario o corredor público.',
          'Gestionamos el alta en el RFC y te orientamos con la e.firma y el CSD.',
          'Armamos tu calendario de obligaciones fiscales y llevamos tu contabilidad desde el primer mes.'
        ],
        note: 'Cuando el trámite requiere la firma de un abogado titulado, se coordina con uno para su presentación.'
      }
    ]
  }
];

export const guideUrl = (slug: string) => `/guias/${slug}/`;

export const guideForService = (serviceSlug: string) => guides.find((guide) => guide.serviceSlug === serviceSlug);

export const formatGuideDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
