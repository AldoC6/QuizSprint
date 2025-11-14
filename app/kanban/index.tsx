import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

const QUESTIONS: Question[] = [
  {
    id: 1,
    texto: "¿Qué representa una tarjeta en un tablero Kanban?",
    opciones: [
      "Un miembro del equipo",
      "Una tarea o elemento de trabajo",
      "Un sprint",
      "Un entregable final",
    ],
    correcta: 1,
    explicacion:
      "En Kanban, cada tarjeta representa una tarea o elemento de trabajo individual que se mueve a través de las diferentes columnas del tablero según avanza en su proceso de completitud.",
  },
  {
    id: 2,
    texto: "¿Qué significa el límite WIP?",
    opciones: [
      "Tiempo de entrega",
      "Cantidad máxima de tareas en progreso",
      "Número total de miembros del equipo",
      "Cantidad de entregables completados",
    ],
    correcta: 1,
    explicacion:
      "WIP (Work In Progress) es la cantidad máxima de tareas que pueden estar en progreso simultáneamente en una columna o en todo el tablero, ayudando a prevenir la sobrecarga.",
  },
  {
    id: 3,
    texto: "¿Qué principio promueve Kanban para la mejora continua?",
    opciones: [
      "Inspección y adaptación",
      "Kaizen",
      "Daily Scrum",
      "Product Backlog Refinement",
    ],
    correcta: 1,
    explicacion:
      "Kaizen es el principio japonés de mejora continua que Kanban adopta, enfocándose en hacer pequeños cambios incrementales de manera constante para optimizar el proceso.",
  },
  {
    id: 4,
    texto: "¿Cuál es el enfoque principal de Kanban?",
    opciones: [
      "Planificación por iteraciones",
      "Flujo continuo de trabajo",
      "Estructura jerárquica",
      "Documentación exhaustiva",
    ],
    correcta: 1,
    explicacion:
      "El enfoque principal de Kanban es mantener un flujo continuo de trabajo, sin las iteraciones fijas de Scrum, permitiendo que las tareas fluyan de manera constante a través del sistema.",
  },
  {
    id: 5,
    texto: "¿Qué se busca al limitar el WIP?",
    opciones: [
      "Acelerar la finalización del proyecto",
      "Reducir el estrés del equipo",
      "Evitar la sobrecarga y mejorar el flujo",
      "Aumentar la multitarea",
    ],
    correcta: 2,
    explicacion:
      "Limitar el WIP busca evitar la sobrecarga del equipo y mejorar el flujo de trabajo, reduciendo el cambio de contexto y permitiendo completar tareas más rápidamente.",
  },
  {
    id: 6,
    texto: "¿Qué significa “Lead Time” en Kanban?",
    opciones: [
      "Tiempo desde que inicia hasta que termina una tarea",
      "Tiempo que tarda el equipo en reunirse",
      "Tiempo de entrega al cliente",
      "Tiempo planificado en el sprint",
    ],
    correcta: 0,
    explicacion:
      "Lead Time es el tiempo total que transcurre desde que una tarea entra en el sistema hasta que se completa, siendo una métrica clave para medir la eficiencia del proceso.",
  },
  {
    id: 7,
    texto: "¿Qué elemento NO forma parte del sistema Kanban?",
    opciones: ["Columnas de flujo", "Tarjetas", "Sprints", "Límites de WIP"],
    correcta: 2,
    explicacion:
      "Los Sprints son específicos de Scrum, no de Kanban. Kanban trabaja con flujo continuo sin iteraciones de tiempo fijo, aunque puede combinarse con Sprints en híbridos como Scrumban.",
  },
  {
    id: 8,
    texto: "¿Qué principio guía la gestión de cambios en Kanban?",
    opciones: [
      "Evitar cualquier cambio",
      "Cambiar solo al inicio del proyecto",
      "Hacer pequeños cambios evolutivos",
      "Cambiar completamente el proceso cada mes",
    ],
    correcta: 2,
    explicacion:
      "Kanban promueve hacer pequeños cambios evolutivos e incrementales, evitando grandes transformaciones disruptivas. Esto reduce resistencia y permite ajustes basados en datos.",
  },
  {
    id: 9,
    texto: "¿Qué ventaja principal ofrece Kanban frente a Scrum?",
    opciones: [
      "Mayor flexibilidad en cambios de tareas",
      "Mejor definición de roles",
      "Planificación cerrada",
      "Uso de iteraciones fijas",
    ],
    correcta: 0,
    explicacion:
      "Kanban ofrece mayor flexibilidad para cambiar prioridades y agregar nuevas tareas en cualquier momento, sin esperar al final de un Sprint como en Scrum.",
  },
  {
    id: 10,
    texto: "¿Qué representa el flujo acumulativo (Cumulative Flow Diagram)?",
    opciones: [
      "El progreso de tareas completadas",
      "La velocidad de trabajo del equipo",
      "El equilibrio entre tareas en diferentes etapas",
      "Los costos del proyecto",
    ],
    correcta: 2,
    explicacion:
      "El Cumulative Flow Diagram visualiza el equilibrio entre tareas en diferentes etapas del proceso a lo largo del tiempo, ayudando a identificar cuellos de botella y problemas de flujo.",
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <QuizTemplate metodology="Kanban" questions={QUESTIONS} />
    </SafeAreaProvider>
  );
};

export default index;
