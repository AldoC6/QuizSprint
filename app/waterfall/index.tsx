import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

const QUESTIONS: Question[] = [
  {
    id: 1,
    texto: "¿Cómo se caracteriza el modelo Waterfall?",
    opciones: [
      "Iterativo y ágil",
      "Secuencial y rígido",
      "Basado en entregas parciales",
      "Centrado en usuarios",
    ],
    correcta: 1,
    explicacion:
      "El modelo Waterfall se caracteriza por ser secuencial y rígido, donde cada fase debe completarse antes de pasar a la siguiente, sin posibilidad de retroceso fácil.",
  },
  {
    id: 2,
    texto: "¿Cuál es la primera fase del modelo Waterfall?",
    opciones: [
      "Diseño",
      "Implementación",
      "Análisis de requerimientos",
      "Pruebas",
    ],
    correcta: 2,
    explicacion:
      "La primera fase del modelo Waterfall es el análisis de requerimientos, donde se documentan todas las necesidades del sistema antes de comenzar el diseño.",
  },
  {
    id: 3,
    texto: "¿Qué ocurre si hay un error en una fase posterior del Waterfall?",
    opciones: [
      "Se corrige en la siguiente iteración",
      "Es costoso y difícil volver atrás",
      "Se ignora hasta el cierre",
      "No afecta al proyecto",
    ],
    correcta: 1,
    explicacion:
      "En Waterfall, corregir errores en fases posteriores es costoso y difícil porque requiere volver atrás en el proceso secuencial, lo que puede implicar rehacer trabajo de múltiples fases.",
  },
  {
    id: 4,
    texto: "¿Cuál es la principal desventaja del modelo Waterfall?",
    opciones: [
      "Exceso de documentación",
      "Falta de flexibilidad ante cambios",
      "Requiere pocos recursos",
      "No usa diagramas",
    ],
    correcta: 1,
    explicacion:
      "La principal desventaja de Waterfall es su falta de flexibilidad ante cambios. Una vez que se avanza en las fases, modificar requisitos o diseño es muy costoso y complicado.",
  },
  {
    id: 5,
    texto: "¿En qué fase se realizan las pruebas?",
    opciones: [
      "Después del diseño",
      "Antes de la implementación",
      "Después de la codificación",
      "Durante la planificación",
    ],
    correcta: 2,
    explicacion:
      "Las pruebas se realizan después de la codificación, como una fase específica y separada. Esto contrasta con metodologías ágiles donde las pruebas son continuas.",
  },
  {
    id: 6,
    texto: "¿Qué documento guía toda la ejecución en Waterfall?",
    opciones: [
      "Product Backlog",
      "Documento de requerimientos (SRS)",
      "Diagrama Kanban",
      "Acta de constitución",
    ],
    correcta: 1,
    explicacion:
      "El Documento de Especificación de Requerimientos del Software (SRS) guía toda la ejecución en Waterfall, definiendo detalladamente todos los requisitos funcionales y no funcionales.",
  },
  {
    id: 7,
    texto: "¿Qué tipo de proyectos se benefician más del modelo Waterfall?",
    opciones: [
      "Con requisitos bien definidos y estables",
      "Con alta incertidumbre",
      "Con cambios frecuentes",
      "En entornos ágiles",
    ],
    correcta: 0,
    explicacion:
      "Waterfall funciona mejor con proyectos que tienen requisitos bien definidos y estables desde el inicio, donde es poco probable que cambien durante el desarrollo.",
  },
  {
    id: 8,
    texto: "¿Qué herramienta es común en Waterfall para planificar tiempos?",
    opciones: [
      "Burndown Chart",
      "Diagrama de Gantt",
      "Kanban Board",
      "Product Backlog",
    ],
    correcta: 1,
    explicacion:
      "El Diagrama de Gantt es la herramienta más común en Waterfall para planificar y visualizar el cronograma del proyecto, mostrando las fases secuenciales y sus duraciones.",
  },
  {
    id: 9,
    texto:
      "¿Cuál de los siguientes es un principio clave del modelo Waterfall?",
    opciones: [
      "Retroalimentación continua",
      "Revisión al final de cada sprint",
      "Completar cada fase antes de continuar",
      "Adaptación continua",
    ],
    correcta: 2,
    explicacion:
      "Un principio clave de Waterfall es completar cada fase completamente antes de continuar con la siguiente. No se puede avanzar hasta validar y cerrar la fase actual.",
  },
  {
    id: 10,
    texto: "¿Qué fase viene inmediatamente después del diseño?",
    opciones: [
      "Implementación o codificación",
      "Pruebas",
      "Análisis",
      "Mantenimiento",
    ],
    correcta: 0,
    explicacion:
      "Después del diseño viene la fase de implementación o codificación, donde se desarrolla el software según las especificaciones definidas en la fase de diseño.",
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <QuizTemplate metodology="Waterfall" questions={QUESTIONS} />
    </SafeAreaProvider>
  );
};

export default index;
