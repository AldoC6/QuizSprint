import QuizTemplate, { type Question } from "@/components/quizes/QuizTemplate";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

const QUESTIONS: Question[] = [
  {
    id: 1,
    texto: "¿Qué rol en Scrum representa las necesidades del cliente?",
    opciones: ["Scrum Master", "Product Owner", "Stakeholder", "Developer"],
    correcta: 1,
    explicacion:
      "El Product Owner es el rol encargado de representar las necesidades del cliente y maximizar el valor del producto, gestionando y priorizando el Product Backlog.",
  },
  {
    id: 2,
    texto: "¿Cuál es la duración recomendada de un Sprint?",
    opciones: ["1 día", "1 semana", "1 a 4 semanas", "2 meses"],
    correcta: 2,
    explicacion:
      "La duración recomendada de un Sprint es de 1 a 4 semanas, siendo 2 semanas lo más común. Esto permite un ciclo de retroalimentación frecuente sin ser demasiado corto.",
  },
  {
    id: 3,
    texto: '¿Qué se revisa en la "Daily Scrum"?',
    opciones: [
      "El estado financiero del proyecto",
      "El progreso diario del equipo",
      "Los riesgos identificados",
      "El cronograma global",
    ],
    correcta: 1,
    explicacion:
      "La Daily Scrum es una reunión diaria de 15 minutos donde el equipo revisa el progreso hacia el Sprint Goal, discutiendo qué se hizo ayer, qué se hará hoy y qué impedimentos existen.",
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
    explicacion:
      "El Product Backlog es una lista ordenada y priorizada de todo lo que se necesita en el producto, gestionada por el Product Owner y refinada continuamente.",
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
    explicacion:
      "Al final de cada Sprint ocurre la Sprint Retrospective, donde el equipo reflexiona sobre su proceso de trabajo y identifica mejoras para el siguiente Sprint.",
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
    explicacion:
      "El Burndown Chart muestra gráficamente el trabajo pendiente (tareas o story points) a lo largo del tiempo, ayudando a visualizar si el equipo está en camino de completar el Sprint.",
  },
  {
    id: 7,
    texto: "¿Quién es responsable de eliminar impedimentos al equipo?",
    opciones: ["Product Owner", "Scrum Master", "Cliente", "Sponsor"],
    correcta: 1,
    explicacion:
      "El Scrum Master es responsable de identificar y eliminar impedimentos que bloquean al equipo, actuando como facilitador y protegiendo al equipo de distracciones externas.",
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
    explicacion:
      "El Sprint Goal es el objetivo que el equipo se compromete a alcanzar durante el Sprint, proporcionando coherencia y enfoque para el trabajo seleccionado del Product Backlog.",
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
    explicacion:
      "La Definition of Done es un acuerdo compartido que describe las condiciones que debe cumplir un incremento de producto para considerarse completo, asegurando calidad consistente.",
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
    explicacion:
      "La Sprint Retrospective es la ceremonia dedicada a la mejora continua, donde el equipo inspecciona su forma de trabajar y crea un plan para implementar mejoras en el siguiente Sprint.",
  },
];

const index = () => {
  return (
    <SafeAreaProvider>
      <QuizTemplate metodology="SCRUM" questions={QUESTIONS} />
    </SafeAreaProvider>
  );
};

export default index;
