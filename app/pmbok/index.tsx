import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

const QUESTIONS: Question[] = [
  {
    id: 1,
    texto: "¿Cuáles son los cinco grupos de procesos del PMBOK?",
    opciones: [
      "Planeación, Desarrollo, Ejecución, Validación y Cierre",
      "Inicio, Planificación, Ejecución, Monitoreo y Cierre",
      "Inicio, Control, Pruebas, Validación y Cierre",
      "Requisitos, Diseño, Construcción, Pruebas y Mantenimiento",
    ],
    correcta: 1,
    explicacion:
      "Según el PMBOK Guide, los cinco grupos de procesos son: Inicio, Planificación, Ejecución, Monitoreo y Control, y Cierre. Estos grupos organizan los 49 procesos del PMBOK.",
  },
  {
    id: 2,
    texto: "¿Qué es un área de conocimiento en PMBOK?",
    opciones: [
      "Un conjunto de herramientas tecnológicas",
      "Un grupo de procesos relacionados por tema",
      "Una metodología de desarrollo ágil",
      "Una fase del ciclo de vida",
    ],
    correcta: 1,
    explicacion:
      "Las áreas de conocimiento agrupan procesos relacionados por tema o función. PMBOK define 10 áreas: Integración, Alcance, Cronograma, Costo, Calidad, Recursos, Comunicaciones, Riesgos, Adquisiciones e Interesados.",
  },
  {
    id: 3,
    texto: "¿Cuál es el objetivo del Acta de Constitución del Proyecto?",
    opciones: [
      "Documentar los requerimientos del usuario",
      "Autorizar formalmente el inicio del proyecto",
      "Estimar los costos iniciales",
      "Asignar recursos humanos",
    ],
    correcta: 1,
    explicacion:
      "El Acta de Constitución (Project Charter) autoriza formalmente la existencia del proyecto y le da al director del proyecto la autoridad para aplicar recursos organizacionales a las actividades del proyecto.",
  },
  {
    id: 4,
    texto: "¿Qué herramienta se utiliza para identificar riesgos?",
    opciones: [
      "Diagrama de Gantt",
      "Análisis PERT",
      "Tormenta de idead y registro de riesgos",
      "Kanban Board",
    ],
    correcta: 2,
    explicacion:
      "La tormenta de ideas (brainstorming) junto con el registro de riesgos son herramientas fundamentales para identificar riesgos. Otras técnicas incluyen análisis FODA, entrevistas y análisis de causa raíz.",
  },
  {
    id: 5,
    texto: "En PMBOK, ¿qué mide la línea base del alcance?",
    opciones: [
      "El presupuesto del proyecto",
      "El tiempo planificado",
      "Lo que se puede entregar",
      "La calidad de los entregables",
    ],
    correcta: 2,
    explicacion:
      "La línea base del alcance incluye el enunciado del alcance del proyecto, la EDT/WBS y el diccionario de la EDT. Define lo que está incluido y excluido del proyecto, es decir, lo que se puede entregar.",
  },
  {
    id: 6,
    texto: "¿Cuál es el propósito de la gestión de interesados (stakeholders)",
    opciones: [
      "Reducir los costos",
      "Alinear expectativas y mantener comunicación",
      "Acelerar la ejecución",
      "Sustituir al director del proyecto",
    ],
    correcta: 1,
    explicacion:
      "La gestión de interesados busca identificar a todas las personas u organizaciones impactadas por el proyecto, y desarrollar estrategias para mantener su compromiso y alinear sus expectativas con los objetivos del proyecto.",
  },
  {
    id: 7,
    texto: '¿Qué proceso pertenece al grupo de "Monitoreo y Control"?',
    opciones: [
      "Crear el acta de constitutiva",
      "Controlar el cronograma",
      "Desarrollar el plan del proyecto",
      "Cierre del proyecto",
    ],
    correcta: 1,
    explicacion:
      "Controlar el cronograma es parte del grupo de Monitoreo y Control. Este grupo supervisa, revisa y regula el progreso y desempeño del proyecto, identificando áreas donde se requieren cambios al plan.",
  },
  {
    id: 8,
    texto:
      "¿Qué herramienta se usa para mostrar la relación entre actividades?",
    opciones: [
      "Diagrama de red (PERT/CPM)",
      "Histograma",
      "Matriz de comunicación",
      "Arbol de decisión",
    ],
    correcta: 0,
    explicacion:
      "Los diagramas de red (PERT/CPM) muestran las dependencias y relaciones lógicas entre las actividades del proyecto. Ayudan a identificar la ruta crítica y las holguras de tiempo.",
  },
  {
    id: 9,
    texto: "¿Qué componente define el costo total estimado del proyecto?",
    opciones: [
      "Presupuesto",
      "Linea base del costo",
      "Estimado de recursos",
      "Curva S",
    ],
    correcta: 1,
    explicacion:
      "La línea base del costo es la versión aprobada del presupuesto del proyecto con fases de tiempo, usado para medir, monitorear y controlar el desempeño general del costo del proyecto.",
  },
  {
    id: 10,
    texto: "¿Qué representa la triple restricción en PMBOK?",
    opciones: [
      "Costo, tiempo y alcance",
      "Costo, tiempo y comunicación",
      "Calidad, liderazgo y riesgos",
      "Alcance, control y calidad",
    ],
    correcta: 0,
    explicacion:
      "La triple restricción (también conocida como triángulo del proyecto) representa las tres variables clave que impactan la calidad: alcance, tiempo y costo. Cualquier cambio en una afecta a las demás.",
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <QuizTemplate metodology="PMBOK" questions={QUESTIONS} />
    </SafeAreaProvider>
  );
};

export default index;
