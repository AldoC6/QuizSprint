import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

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
  },
  {
    id: 7,
    texto: "¿Qué elemento NO forma parte del sistema Kanban?",
    opciones: ["Columnas de flujo", "Tarjetas", "Sprints", "Límites de WIP"],
    correcta: 2,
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
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
        <View>
          <QuizTemplate metodology="Waterfall" questions={QUESTIONS} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default index;
