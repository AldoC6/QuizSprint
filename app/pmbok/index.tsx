import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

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
  },
  {
    id: 7,
    texto: "¿Qué proceso pertenece al grupo de “Monitoreo y Control”?",
    opciones: [
      "Crear el acta de constitutiva",
      "Controlar el cronograma",
      "Desarrollar el plan del proyecto",
      "Cierre del proyecto",
    ],
    correcta: 1,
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
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
        <View>
          <QuizTemplate metodology="PMBOK" questions={QUESTIONS} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default index;
