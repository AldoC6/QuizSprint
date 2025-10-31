import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const QUESTIONS: Question[] = [
  {
    id: 1,
    texto: "¿Qué rol en Scrum representa las necesidades del cliente?",
    opciones: ["Scrum Master", "Product Owner", "Stakeholder", "Developer"],
    correcta: 1,
  },
  {
    id: 2,
    texto: "¿Cuál es la duración recomendada de un Sprint?",
    opciones: ["1 día", "1 semana", "1 a 4 semanas", "2 meses"],
    correcta: 2,
  },
  {
    id: 3,
    texto: "¿Qué se revisa en la “Daily Scrum”?",
    opciones: [
      "El estado financiero del proyecto",
      "El progreso diario del equipo",
      "Los riesgos identificados",
      "El cronograma global",
    ],
    correcta: 1,
  },
  {
    id: 4,
    texto: "¿Qué artefacto contiene la lista priorizada de requisitos?",
    opciones: [
      "Product Backlog",
      "Sprint Backlog",
      "Burndown Chart",
      "Roadmap",
    ],
    correcta: 0,
  },
  {
    id: 5,
    texto: "¿Qué evento ocurre al final de cada Sprint?",
    opciones: [
      "Daily Scrum",
      "Sprint Retrospective",
      "Planning Meeting",
      "Kickoff",
    ],
    correcta: 1,
  },
  {
    id: 6,
    texto: "¿Qué mide el gráfico Burndown?",
    opciones: [
      "Los costos acumulados",
      "El avance de tareas pendientes",
      "Los defectos encontrados",
      "El tiempo invertido por tarea",
    ],
    correcta: 1,
  },
  {
    id: 7,
    texto: "¿Quién es responsable de eliminar impedimentos al equipo?",
    opciones: ["Product Owner", "Scrum Master", "Cliente", "Sponsor"],
    correcta: 1,
  },
  {
    id: 8,
    texto: "¿Qué documento define el objetivo del Sprint?",
    opciones: [
      "Sprint Goal",
      "Product Roadmap",
      "Definition of Done",
      "Sprint Plan",
    ],
    correcta: 0,
  },
  {
    id: 9,
    texto: "¿Qué describe la “Definition of Done”?",
    opciones: [
      "El alcance general del producto",
      "Las condiciones para considerar un trabajo terminado",
      "La cantidad de tareas a realizar",
      "Los requisitos del cliente",
    ],
    correcta: 1,
  },
  {
    id: 10,
    texto: "¿Qué práctica fomenta la mejora continua del equipo?",
    opciones: [
      "Sprint Retrospective",
      "Daily Scrum",
      "Review Meeting",
      "Estimación por puntos",
    ],
    correcta: 0,
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
        <View>
          <QuizTemplate metodology="SCRUM" questions={QUESTIONS} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default index;
