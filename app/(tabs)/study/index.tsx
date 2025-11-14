import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

type Methodology = "scrum" | "kanban" | "waterfall" | "pmbok" | null;

export default function Study() {
  const [selectedMethodology, setSelectedMethodology] =
    useState<Methodology>(null);

  const methodologies = [
    {
      id: "scrum",
      name: "Scrum",
      icon: "S",
      description:
        "Marco de trabajo ágil para desarrollo iterativo e incremental",
      content: {
        definition:
          "Scrum es un marco de trabajo ágil y liviano que ayuda a las personas, equipos y organizaciones a generar valor a través de soluciones adaptativas para problemas complejos. Se basa en el empirismo y el pensamiento Lean, promoviendo un enfoque iterativo e incremental para optimizar la previsibilidad y controlar el riesgo.",
        origins: [
          "Desarrollado por Ken Schwaber y Jeff Sutherland en la década de 1990",
          'Basado en el artículo "The New New Product Development Game" (1986)',
          "Publicación de la Guía Scrum oficial en 2010",
          "Actualizaciones regulares basadas en la experiencia práctica",
          "Adoptado mundialmente en diversos sectores más allá del software",
        ],
        principles: [
          "Transparencia: Todos los aspectos del proceso deben ser visibles para quienes son responsables del resultado. Requiere estándares comunes y un entendimiento compartido",
          "Inspección: Los artefactos y el progreso hacia objetivos acordados deben inspeccionarse frecuentemente para detectar variaciones o problemas indeseables",
          "Adaptación: Cuando un proceso se desvía fuera de límites aceptables, el proceso o materiales deben ajustarse lo antes posible para minimizar la desviación",
        ],
        values: [
          "Compromiso: Los miembros se comprometen personalmente a lograr los objetivos del equipo",
          "Coraje: Hacer lo correcto y trabajar en problemas difíciles",
          "Enfoque: Todos se enfocan en el trabajo del Sprint y los objetivos del equipo",
          "Apertura: El equipo y los interesados acuerdan ser abiertos sobre el trabajo y los desafíos",
          "Respeto: Los miembros se respetan entre sí como personas capaces e independientes",
        ],
        roles: [
          "Dueño de Producto (Product Owner): Responsable de maximizar el valor del producto resultante del trabajo del equipo. Gestiona la Pila de Producto (Product Backlog), asegura que esté ordenado y es visible para todos, y garantiza que el equipo entienda los elementos",
          "Maestro Scrum (Scrum Master): Responsable de establecer Scrum según la Guía Scrum. Ayuda a todos a entender la teoría y práctica de Scrum, tanto dentro del equipo como en la organización. Elimina impedimentos y facilita eventos cuando es necesario",
          "Desarrolladores (Developers): Profesionales que realizan el trabajo de entregar un incremento de producto terminado que potencialmente se pueda liberar al final de cada Iteración (Sprint). Son autoorganizados y multifuncionales",
        ],
        events: [
          "Iteración (Sprint): Contenedor de todos los eventos de Scrum, con duración fija de un mes o menos. Una nueva Iteración comienza inmediatamente después de la conclusión de la anterior",
          "Planificación de Iteración (Sprint Planning): Evento de máximo 8 horas para Iteraciones de un mes. Se crea el plan de la Iteración abordando: ¿Por qué es valiosa esta Iteración? ¿Qué se puede hacer en esta Iteración? ¿Cómo se realizará el trabajo elegido?",
          "Scrum Diario (Daily Scrum): Evento de 15 minutos para los Desarrolladores. Inspeccionan el progreso hacia el Objetivo de la Iteración (Sprint Goal) y adaptan la Pila de Iteración (Sprint Backlog) según sea necesario. Mejora la comunicación, identifica impedimentos y promueve la toma rápida de decisiones",
          "Revisión de Iteración (Sprint Review): Evento de máximo 4 horas para Iteraciones de un mes. El equipo Scrum presenta el incremento a las partes interesadas (stakeholders) y se discute el progreso hacia el Objetivo del Producto (Product Goal). Es una sesión de trabajo, no una presentación",
          "Retrospectiva de Iteración (Sprint Retrospective): Evento de máximo 3 horas para Iteraciones de un mes. El equipo inspecciona cómo fue la última Iteración respecto a individuos, interacciones, procesos, herramientas y Definición de Terminado (Definition of Done). Identifica mejoras para la siguiente Iteración",
        ],
        artifacts: [
          "Pila de Producto (Product Backlog): Lista emergente y ordenada de lo necesario para mejorar el producto. Es la única fuente de trabajo emprendido por el equipo Scrum. Incluye el Objetivo del Producto que describe el estado futuro del producto",
          "Pila de Iteración (Sprint Backlog): Compuesta por el Objetivo de la Iteración, los elementos de la Pila de Producto seleccionados para la Iteración, y un plan para entregar el incremento. Es un plan por y para los Desarrolladores, altamente visible y actualizado en tiempo real",
          "Incremento: Paso concreto hacia el Objetivo del Producto. Cada incremento es aditivo a todos los anteriores y verificado para asegurar que todos funcionan juntos. Debe ser utilizable para proporcionar valor, cumpliendo con la Definición de Terminado",
        ],
        commitments: [
          "Objetivo del Producto (Product Goal): Describe un estado futuro del producto y sirve como objetivo a largo plazo para el equipo Scrum",
          "Objetivo de la Iteración (Sprint Goal): Objetivo único de la Iteración que proporciona coherencia y enfoque, y permite flexibilidad sobre el trabajo exacto necesario para alcanzarlo",
          "Definición de Terminado (Definition of Done): Descripción formal del estado del incremento cuando cumple las medidas de calidad requeridas. Cuando un elemento de la Pila de Producto cumple con la Definición de Terminado, nace un incremento",
        ],
        benefits: [
          "Entrega temprana y frecuente de valor al cliente",
          "Mayor flexibilidad para responder a cambios",
          "Mejor calidad del producto mediante inspección continua",
          "Mayor transparencia y visibilidad del progreso",
          "Equipos más motivados y productivos",
          "Reducción de riesgos mediante retroalimentación temprana",
          "Retorno de inversión mejorado al enfocarse en características de alto valor",
        ],
        whenToUse: [
          "Proyectos con requisitos cambiantes o poco claros al inicio",
          "Productos que requieren retroalimentación frecuente del cliente",
          "Entornos que valoran la adaptabilidad y respuesta rápida",
          "Equipos pequeños y co-ubicados o remotos bien comunicados",
          "Organizaciones que buscan mejorar continuamente sus procesos",
        ],
      },
    },
    {
      id: "kanban",
      name: "Kanban",
      icon: "K",
      description: "Sistema visual para gestionar el trabajo en progreso",
      content: {
        definition:
          "Kanban es un método de gestión y mejora del trabajo en sistemas humanos. Se enfoca en visualizar el trabajo, limitar el trabajo en progreso y maximizar la eficiencia (o flujo). Los equipos Kanban se centran en reducir el tiempo que toma completar un proyecto (o historia de usuario) de principio a fin.",
        origins: [
          "Desarrollado por Taiichi Ohno en Toyota en la década de 1940",
          "Originalmente un sistema de programación para manufactura lean",
          "Adaptado para el trabajo del conocimiento por David Anderson en 2000s",
          'Publicación del libro "Kanban" por David Anderson en 2010',
          "Evolución continua con el Método Kanban moderno",
        ],
        corePrinciples: [
          "Comenzar con lo que hace ahora: Kanban no requiere cambios organizacionales significativos inicialmente. Respeta los roles, responsabilidades y títulos actuales",
          "Acordar perseguir el cambio evolutivo e incremental: El cambio se realiza mediante pequeños pasos acordados colaborativamente",
          "Fomentar actos de liderazgo en todos los niveles: Desde colaboradores individuales hasta alta gerencia, todos pueden contribuir con ideas de mejora",
        ],
        coreValues: [
          "Transparencia: Compartir información abiertamente mejora el flujo de valor",
          "Balance: Diferentes aspectos, puntos de vista y capacidades necesitan equilibrio para ser efectivos",
          "Colaboración: El trabajo cooperativo produce mejores resultados",
          "Enfoque en el cliente: Entregar valor al cliente es el centro del método",
          "Flujo: El movimiento continuo y fluido del trabajo crea valor",
          "Liderazgo: La capacidad de inspirar a otros a través del ejemplo, palabras y reflexión",
          "Comprensión: El conocimiento del proceso es fundamental para mejorarlo",
          "Acuerdo: El compromiso compartido conduce a un progreso más efectivo",
          "Respeto: Valorar, comprender y mostrar consideración por las personas",
        ],
        generalPractices: [
          "Visualizar el flujo de trabajo: Usar un tablero Kanban con columnas que representan los estados del trabajo. Esto hace visible el proceso y los problemas",
          "Limitar el trabajo en progreso (TEP): Establecer límites en cuántos elementos pueden estar en cada estado. Esto previene la sobrecarga y mejora el flujo",
          "Gestionar el flujo: Monitorear, medir y reportar el flujo de trabajo. Usar métricas para identificar y eliminar bloqueos",
          "Hacer las políticas explícitas: Definir claramente cómo funciona el proceso. Esto facilita las discusiones sobre mejoras",
          "Implementar ciclos de retroalimentación: Establecer revisiones regulares a varios niveles (operativo, de riesgo, estratégico)",
          "Mejorar colaborativamente, evolucionar experimentalmente: Usar modelos y el método científico para implementar cambios evolutivos",
        ],
        metrics: [
          "Tiempo de Entrega (Lead Time): Tiempo total desde que se solicita un elemento hasta que se entrega. Incluye tiempo de espera y tiempo de procesamiento. Perspectiva del cliente",
          "Tiempo de Ciclo (Cycle Time): Tiempo que toma completar un elemento una vez que se comienza el trabajo activo. No incluye tiempo de espera. Perspectiva del equipo",
          "Rendimiento (Throughput): Número de elementos completados en un período de tiempo específico. Mide la productividad del sistema",
          "Trabajo en Progreso (TEP): Cantidad de trabajo iniciado pero no completado. Clave para limitar la sobrecarga del sistema",
          "Diagrama de Flujo Acumulado (DFA): Gráfico que muestra cómo evolucionan los elementos a través de diferentes estados. Revela cuellos de botella",
          "Eficiencia de Flujo: Proporción de tiempo de valor agregado vs. tiempo de entrega total",
        ],
        boardElements: [
          "Columnas: Representan los estados del flujo de trabajo (Por Hacer, En Progreso, Revisión, Hecho, etc.)",
          "Tarjetas: Representan elementos de trabajo individuales que fluyen a través del tablero",
          "Límites de TEP: Números en columnas que establecen cuántas tarjetas pueden estar en ese estado",
          "Carriles (Swimlanes): Filas horizontales que pueden separar diferentes tipos de trabajo o prioridades",
          "Clases de Servicio: Categorización del trabajo según urgencia y valor (Expedito, Estándar, Fecha fija, Intangible)",
          "Bloqueadores: Indicadores visuales de elementos que no pueden progresar",
        ],
        benefits: [
          "Mayor visibilidad del trabajo y el proceso completo",
          "Identificación rápida de cuellos de botella y problemas",
          "Mejora continua basada en datos objetivos",
          "Flexibilidad para cambiar prioridades sin disrumpir el flujo",
          "Reducción del tiempo de entrega (lead time)",
          "Balance de la carga de trabajo del equipo",
          "Prevención de la sobrecarga del sistema",
          "Mejora en la predictibilidad de entrega",
          "No requiere cambios organizacionales drásticos",
          "Facilita la identificación de desperdicios en el proceso",
        ],
        vsScrum: [
          "Kanban: Flujo continuo, sin iteraciones fijas. Cambios pueden hacerse en cualquier momento",
          "Scrum: Iteraciones de tiempo fijo. Cambios esperan a la siguiente iteración",
          "Kanban: Sin roles prescritos. Se mantienen roles existentes",
          "Scrum: Roles definidos (Dueño de Producto, Maestro Scrum, Desarrolladores)",
          "Kanban: Entrega continua según capacidad y prioridad",
          "Scrum: Entrega al final de cada iteración",
          "Kanban: Enfoque en el flujo y reducción del tiempo de entrega",
          "Scrum: Enfoque en iteraciones completas y velocidad del equipo",
        ],
        whenToUse: [
          "Trabajo de soporte o mantenimiento con prioridades cambiantes",
          "Proyectos donde las estimaciones son difíciles o innecesarias",
          "Equipos que necesitan flexibilidad máxima en la priorización",
          "Organizaciones que buscan cambio evolutivo sin disrumpir operaciones actuales",
          "Procesos donde la mejora continua del flujo es prioritaria",
          "Equipos maduros que ya funcionan bien pero buscan optimizar",
        ],
      },
    },
    {
      id: "waterfall",
      name: "Waterfall",
      icon: "W",
      description: "Enfoque secuencial y lineal de gestión de proyectos",
      content: {
        definition:
          "El modelo en cascada es un enfoque de desarrollo de software secuencial y lineal donde el progreso fluye constantemente hacia abajo (como una cascada) a través de las fases de concepción, inicio, análisis, diseño, construcción, pruebas, implementación y mantenimiento. Cada fase debe completarse antes de que comience la siguiente, y típicamente no hay vuelta atrás.",
        origins: [
          "Descrito por primera vez por Winston W. Royce en 1970 (aunque él criticaba su uso estricto)",
          "Popularizado en las décadas de 1970 y 1980 como el estándar de facto",
          "Derivado de procesos de ingeniería y manufactura tradicionales",
          "Adoptado por el Departamento de Defensa de EE.UU. en el estándar DOD-STD-2167",
          "Sigue siendo usado en industrias con altos requisitos de regulación",
        ],
        phases: [
          "1. Análisis de Requisitos: Se recopilan y documentan todos los requisitos del sistema. Se crea un documento de especificación de requisitos (SRS) que debe ser aprobado por el cliente. No se avanza hasta que todos los requisitos estén completamente definidos y acordados",
          "2. Diseño del Sistema: Se transforma la especificación de requisitos en una arquitectura de software. Se crean diagramas de arquitectura, diseño de base de datos, interfaces de usuario y especificaciones técnicas detalladas. Se divide en diseño de alto nivel (arquitectura) y diseño detallado (componentes)",
          "3. Implementación (Codificación): Los desarrolladores escriben el código según las especificaciones de diseño. Se desarrollan unidades o módulos individuales. Se realizan pruebas unitarias de cada componente desarrollado",
          "4. Integración y Pruebas: Los módulos individuales se combinan y se prueban como un sistema completo. Se realizan pruebas de sistema, pruebas de integración y pruebas de aceptación del usuario (UAT). Se verifican todos los requisitos definidos en la primera fase",
          "5. Despliegue (Implementación): El sistema completo se despliega en el entorno de producción. Se realiza la instalación, configuración y migración de datos si es necesario. Se capacita a los usuarios finales y se entrega la documentación",
          "6. Mantenimiento: Se proporciona soporte continuo, corrección de errores y actualizaciones. Se manejan los cambios y mejoras solicitadas por los usuarios. Puede incluir mantenimiento correctivo, adaptativo, perfectivo y preventivo",
        ],
        characteristics: [
          "Secuencial y lineal: Cada fase debe completarse antes de comenzar la siguiente",
          "Documentación exhaustiva: Se genera documentación detallada en cada fase que sirve como entrada para la siguiente",
          "Requisitos fijos: Los requisitos se definen completamente al inicio y no se espera que cambien",
          "Revisiones formales: Cada fase termina con una revisión formal y aprobación antes de proceder",
          "Sin superposición de fases: Las fases son distintas y no se superponen",
          "Entrega única: El producto completo se entrega al final del proceso",
          "Planificación inicial extensa: Todo el proyecto se planifica en detalle desde el principio",
        ],
        advantages: [
          "Estructura simple y fácil de entender: El enfoque lineal es intuitivo y fácil de explicar a stakeholders",
          "Gestión sencilla: Las fases bien definidas facilitan la planificación, programación y presupuestación",
          "Documentación completa: Extensa documentación facilita transferencias de conocimiento y mantenimiento",
          "Progreso medible: Es fácil medir el progreso ya que las fases son claras y discretas",
          "Apropiado para proyectos estables: Funciona bien cuando los requisitos son claros, fijos y bien entendidos",
          "Buenos para equipos distribuidos: La documentación detallada facilita el trabajo con equipos geográficamente dispersos",
          "Proceso disciplinado: La estructura rígida asegura que no se omitan pasos importantes",
          "Funciona bien con tecnologías maduras: Menos riesgo cuando se usan tecnologías bien conocidas",
        ],
        disadvantages: [
          "Inflexibilidad ante cambios: Cambios tardíos son costosos y difíciles de implementar. Volver a fases anteriores puede invalidar trabajo considerable",
          "Feedback tardío del cliente: El cliente ve el producto funcionando solo al final, cuando es costoso hacer cambios significativos",
          "Alto riesgo e incertidumbre: Los problemas se descubren tarde en el proceso, cuando son más costosos de corregir",
          "No apto para proyectos complejos: Difícil definir todos los requisitos por adelantado en sistemas complejos",
          "Tiempo prolongado hasta el valor: No se entrega valor hasta el final del proyecto",
          "Asume requisitos estables: Poco realista en la mayoría de entornos empresariales modernos",
          "Dificultad con requisitos ambiguos: No funciona bien cuando los requisitos no están claros al inicio",
          "Testing tardío: Los defectos se descubren tarde, cuando son más caros de corregir",
          "Integración tardía: Los problemas de integración solo se descubren hacia el final",
        ],
        deliverables: [
          "Requisitos: Documento de Especificación de Requisitos del Software, Casos de Uso, Historias de Usuario",
          "Diseño: Documentos de Arquitectura, Diagramas de Modelado, Diseño de Base de Datos, Especificaciones de Interfaz",
          "Implementación: Código fuente, Documentación de código, Resultados de pruebas unitarias",
          "Pruebas: Plan de Pruebas, Casos de Prueba, Reportes de Defectos, Informe de Pruebas",
          "Despliegue: Manual de Usuario, Guías de Instalación, Documentación de Sistema",
          "Mantenimiento: Reportes de Incidentes, Registros de Cambios, Actualizaciones de Documentación",
        ],
        variations: [
          "Modelo V: Variante donde las fases de prueba están directamente vinculadas con las fases de desarrollo correspondientes",
          "Modelo Sashimi: Permite cierta superposición entre fases adyacentes",
          "Cascada con Iteraciones: Permite cierta iteración entre fases adyacentes pero mantiene la estructura general",
          "Cascada Incremental: Divide el proyecto en construcciones, cada una siguiendo el modelo cascada",
        ],
        bestFor: [
          "Proyectos con requisitos muy bien definidos y estables",
          "Sistemas donde la seguridad y regulación son críticas (médico, aeroespacial, militar)",
          "Proyectos pequeños y cortos con tecnología bien comprendida",
          "Migración o actualización de sistemas existentes bien documentados",
          "Proyectos donde el presupuesto y cronograma son fijos",
          "Entornos donde los stakeholders requieren documentación completa",
          "Proyectos con dependencias externas estrictas",
        ],
        notRecommendedFor: [
          "Proyectos donde los requisitos son inciertos o propensos a cambios",
          "Proyectos innovadores con tecnologías nuevas",
          "Productos que requieren feedback frecuente del usuario",
          "Proyectos de larga duración (más de 6-12 meses)",
          "Sistemas complejos con muchas interdependencias",
          "Entornos de negocio dinámicos y cambiantes",
        ],
      },
    },
    {
      id: "pmbok",
      name: "PMBOK",
      icon: "P",
      description: "Guía de fundamentos para la dirección de proyectos",
      content: {
        definition:
          "La Guía PMBOK (Project Management Body of Knowledge) es un estándar reconocido globalmente para la profesión de gestión de proyectos. Publicada por el Project Management Institute (PMI), proporciona pautas para la dirección de proyectos individuales y define conceptos relacionados con la gestión de proyectos. Es una guía fundamental, no una metodología rígida.",
        evolution: [
          "Primera edición publicada en 1996 como un documento de estándares",
          "Guía PMBOK Sexta Edición (2017): Enfoque tradicional en procesos",
          "Guía PMBOK Séptima Edición (2021): Cambio mayor hacia principios y dominios de desempeño",
          "La séptima edición se centra en la entrega basada en valor y resultados",
          "Reconocido como estándar del Instituto Nacional Estadounidense de Estándares",
          "Adoptado globalmente como referencia de mejores prácticas",
        ],
        principles: [
          "Administrador diligente, respetuoso y cuidadoso: Los project managers demuestran integridad, cuidado y confiabilidad mientras permanecen atentos a las responsabilidades internas y externas",
          "Entorno colaborativo del equipo: Los project managers crean y mantienen una cultura de equipo que facilita la colaboración, asistencia mutua y desempeño individual y colectivo",
          "Involucramiento efectivo de los interesados: Los project managers interactúan proactivamente con los interesados, gestionan expectativas y buscan el compromiso y apoyo apropiados",
          "Enfoque en el valor: Los project managers evalúan continuamente y redirigen el proyecto para maximizar el valor del negocio entregado",
          "Pensamiento sistémico: Los project managers reconocen, evalúan y responden a las dinámicas del sistema interno y externo de manera holística",
          "Liderazgo: Los project managers demuestran y adaptan comportamientos de liderazgo apropiados para apoyar las necesidades individuales y del equipo",
          "Adaptación y resiliencia: Los project managers adaptan su enfoque basándose en el contexto para gestionar efectivamente entornos cambiantes y de alta incertidumbre",
          "Calidad integrada: Los project managers mantienen un enfoque en la calidad en todos los aspectos del proyecto",
          "Complejidad: Los project managers continuamente evalúan y navegan la complejidad del proyecto para identificar enfoques que mejor se adapten",
          "Optimización de respuestas a riesgo: Los project managers continuamente evalúan la exposición a riesgo y optimizan las respuestas en todos los niveles del proyecto",
          "Adaptabilidad y resiliencia: Los project managers construyen adaptabilidad y resiliencia en el enfoque de la organización y el equipo",
          "Gestión del cambio: Los project managers facilitan el cambio para lograr el estado futuro previsto",
        ],
        performanceDomains: [
          "Interesados: Actividades y funciones asociadas con los interesados. Incluye identificación, análisis, priorización y compromiso con stakeholders",
          "Equipo: Actividades y funciones asociadas con las personas responsables de producir los entregables del proyecto. Incluye cultura, liderazgo y gestión del equipo",
          "Enfoque de desarrollo y ciclo de vida: Actividades y funciones asociadas con el enfoque, cadencia y fases del ciclo de vida del proyecto. Incluye selección entre predictivo, adaptativo o híbrido",
          "Planificación: Actividades y funciones para establecer y mantener la organización y coordinación necesarias para entregar el alcance y los objetivos del proyecto",
          "Trabajo del proyecto: Actividades y funciones para establecer procesos, gestionar recursos físicos y fomentar un entorno de aprendizaje",
          "Entrega: Actividades y funciones asociadas con la entrega del alcance y la calidad para la cual se emprendió el proyecto",
          "Medición: Actividades y funciones asociadas con la evaluación del desempeño del proyecto y tomar acciones apropiadas para mantener el desempeño aceptable",
          "Incertidumbre: Actividades y funciones asociadas con riesgo e incertidumbre. Incluye gestión de riesgos, oportunidades y ambigüedad",
        ],
        processGroups: [
          "Inicio: Procesos para definir un nuevo proyecto o fase. Se obtiene autorización para iniciar el proyecto o fase. Se identifica a los interesados iniciales",
          "Planificación: Procesos para establecer el alcance del proyecto, refinar objetivos y definir el curso de acción requerido para alcanzar los objetivos. Se desarrolla el plan de gestión del proyecto",
          "Ejecución: Procesos para completar el trabajo definido en el plan de gestión del proyecto. Se coordina a personas y recursos, se integra y realiza las actividades del proyecto",
          "Monitoreo y Control: Procesos para rastrear, revisar y regular el progreso y desempeño del proyecto. Se identifican áreas donde se requieren cambios al plan y se inician los cambios correspondientes",
          "Cierre: Procesos para finalizar formalmente todas las actividades del proyecto, fase o contrato. Se verifica que todos los procesos definidos se han completado",
        ],
        knowledgeAreas: [
          "Gestión de la Integración: Procesos y actividades para identificar, definir, combinar, unificar y coordinar los diversos procesos y actividades de dirección del proyecto. Incluye el desarrollo del acta de constitución, plan de gestión, dirección y control del trabajo, gestión del conocimiento y cierre",
          "Gestión del Alcance: Procesos para asegurar que el proyecto incluya todo el trabajo requerido y solo el trabajo requerido. Incluye planificar la gestión del alcance, recopilar requisitos, definir el alcance, crear la EDT, validar el alcance y controlar el alcance",
          "Gestión del Cronograma: Procesos para gestionar la finalización oportuna del proyecto. Incluye planificar la gestión del cronograma, definir actividades, secuenciar actividades, estimar duraciones, desarrollar el cronograma y controlar el cronograma",
          "Gestión de Costos: Procesos involucrados en planificar, estimar, presupuestar, financiar, gestionar y controlar costos para que el proyecto se complete dentro del presupuesto aprobado",
          "Gestión de la Calidad: Procesos para incorporar la política de calidad de la organización en cuanto a planificación, gestión y control de requisitos de calidad del proyecto y producto",
          "Gestión de Recursos: Procesos para identificar, adquirir y gestionar los recursos necesarios. Incluye recursos humanos, físicos, de equipo, suministros y materiales",
          "Gestión de Comunicaciones: Procesos para asegurar que la información del proyecto sea planificada, recopilada, creada, distribuida, almacenada, recuperada, gestionada, controlada, monitoreada y finalmente dispuesta de manera oportuna y apropiada",
          "Gestión de Riesgos: Procesos para conducir la planificación, identificación, análisis, planificación de respuesta, implementación de respuesta y monitoreo de riesgos en un proyecto",
          "Gestión de Adquisiciones: Procesos para comprar o adquirir productos, servicios o resultados externos al equipo del proyecto. Incluye planificar, conducir, controlar y cerrar adquisiciones",
          "Gestión de Interesados: Procesos para identificar a todas las personas, grupos u organizaciones que podrían impactar o ser impactados por el proyecto, analizar expectativas e impacto de los interesados, y desarrollar estrategias apropiadas para involucrar efectivamente a los interesados",
        ],
        tailoring: [
          "El tailoring (adaptación) es la determinación deliberada de la combinación de procesos, entradas, herramientas, técnicas, salidas y fases del ciclo de vida apropiadas para gestionar un proyecto",
          "Cada proyecto es único y requiere cierto grado de adaptación",
          "Consideraciones incluyen: tamaño del proyecto, complejidad, importancia, restricciones, cultura organizacional, disponibilidad de recursos, madurez PM",
          "No todos los procesos, herramientas o técnicas son necesarios en todos los proyectos",
        ],
        agileConsiderations: [
          "PMBOK 7ª edición abraza tanto enfoques predictivos como adaptativos",
          "Reconoce la validez de metodologías ágiles, iterativas e híbridas",
          "Enfatiza la selección del enfoque de ciclo de vida apropiado al contexto",
          "PMI también ofrece la guía Agile Practice Guide como complemento",
        ],
        value: [
          "Estándar reconocido globalmente proporciona lenguaje común",
          "Base para la certificación de Profesional en Dirección de Proyectos",
          "Aplicable a proyectos de cualquier industria y tamaño",
          "Facilita mejores prácticas y lecciones aprendidas de la profesión",
          "Proporciona marco de trabajo flexible adaptable a diferentes contextos",
          "Mejora las tasas de éxito de proyectos cuando se aplica apropiadamente",
        ],
      },
    },
  ];

  const renderMethodologyDetail = () => {
    const methodology = methodologies.find((m) => m.id === selectedMethodology);
    if (!methodology) return null;

    return (
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <TouchableOpacity
          onPress={() => setSelectedMethodology(null)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <MaterialIcons name="arrow-back" size={24} color="#6B4423" />
          <Text style={{ marginLeft: 8, color: "#6B4423", fontSize: 16 }}>
            Volver
          </Text>
        </TouchableOpacity>

        <View
          style={{
            backgroundColor: "#6B4423",
            padding: 15,
            borderRadius: 10,
            marginBottom: 15,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#FFFFFF",
            }}
          >
            {methodology.name}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 16,
            color: "#666",
            marginBottom: 20,
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          {methodology.description}
        </Text>

        <View
          style={{
            backgroundColor: "#F5F5F5",
            padding: 15,
            borderRadius: 10,
            marginBottom: 20,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#6B4423",
              marginBottom: 10,
            }}
          >
            Definición
          </Text>
          <Text style={{ fontSize: 15, color: "#333", lineHeight: 22 }}>
            {methodology.content.definition}
          </Text>
        </View>

        {Object.entries(methodology.content).map(([key, value]) => {
          if (key === "definition" || !Array.isArray(value)) return null;

          const titles: Record<string, string> = {
            origins: "Orígenes e Historia",
            principles: "Principios",
            values: "Valores",
            roles: "Roles",
            events: "Eventos",
            artifacts: "Artefactos",
            commitments: "Compromisos",
            practices: "Prácticas",
            generalPractices: "Prácticas Generales",
            corePrinciples: "Principios Fundamentales",
            coreValues: "Valores Fundamentales",
            metrics: "Métricas",
            boardElements: "Elementos del Tablero",
            benefits: "Beneficios",
            phases: "Fases",
            characteristics: "Características",
            advantages: "Ventajas",
            disadvantages: "Desventajas",
            deliverables: "Entregables",
            variations: "Variaciones",
            bestFor: "Mejor Usado Para",
            notRecommendedFor: "No Recomendado Para",
            whenToUse: "Cuándo Usar",
            vsScrum: "Kanban vs Scrum",
            processGroups: "Grupos de Procesos",
            knowledgeAreas: "Áreas de Conocimiento",
            performanceDomains: "Dominios de Desempeño",
            keyPrinciples: "Principios Clave",
            evolution: "Evolución",
            tailoring: "Adaptación (Tailoring)",
            agileConsiderations: "Consideraciones Ágiles",
            value: "Valor del PMBOK",
          };

          return (
            <View key={key} style={{ marginBottom: 20 }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "bold",
                  color: "#6B4423",
                  marginBottom: 10,
                }}
              >
                {titles[key] || key}
              </Text>
              {value.map((item: string, index: number) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    marginBottom: 8,
                    paddingLeft: 10,
                  }}
                >
                  <Text style={{ color: "#6B4423", marginRight: 8 }}>•</Text>
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 15,
                      color: "#333",
                      lineHeight: 22,
                    }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          );
        })}

        <View style={{ height: 40 }} />
      </ScrollView>
    );
  };

  if (selectedMethodology) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
          {renderMethodologyDetail()}
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <View style={{ alignItems: "center", paddingTop: 20 }}>
          <Image
            style={{
              width: 500,
              height: 120,
              resizeMode: "contain",
            }}
            source={require("@/assets/images/oso.png")}
          />

          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: "#000",
              textAlign: "center",
              marginTop: 15,
              marginBottom: 10,
            }}
          >
            Material de Estudio
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: "#666",
              textAlign: "center",
              paddingHorizontal: 30,
              marginBottom: 20,
            }}
          >
            Aprende sobre cada metodología antes de hacer los quizes
          </Text>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 20 }}>
          {methodologies.map((methodology) => (
            <TouchableOpacity
              key={methodology.id}
              onPress={() =>
                setSelectedMethodology(methodology.id as Methodology)
              }
              style={{
                backgroundColor: "#F5F5F5",
                borderRadius: 15,
                padding: 20,
                marginBottom: 15,
                flexDirection: "row",
                alignItems: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: "#6B4423",
                    marginBottom: 5,
                  }}
                >
                  {methodology.name}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#666",
                    lineHeight: 20,
                  }}
                >
                  {methodology.description}
                </Text>
              </View>
              <MaterialIcons name="chevron-right" size={28} color="#6B4423" />
            </TouchableOpacity>
          ))}
          <View style={{ height: 20 }} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
