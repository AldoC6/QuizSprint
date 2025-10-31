import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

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
