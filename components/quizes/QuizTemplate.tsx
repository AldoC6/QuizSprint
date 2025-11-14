import { useAuth } from "@/context/AuthContext";
import { playQuizMusic, stopQuizMusic } from "@/hooks/quizMusic";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { errorSound, successSound } from "@/constants/sound";
import { playSound } from "@/hooks/useSound";

// Tipo de pregunta
export type Question = {
  id: number;
  texto: string;
  opciones: string[]; // [a, b, c, d]
  correcta: number; // índice de la opción correcta (0-3)
  explicacion?: string; // explicación de la respuesta correcta
};

// formatea segundos -> "mm:ss"
function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  const mm = m < 10 ? `0${m}` : `${m}`;
  const ss = s < 10 ? `0${s}` : `${s}`;
  return `${mm}:${ss}`;
}

type QuizTemplateProps = {
  metodology: "PMBOK" | "SCRUM" | "Kanban" | "Waterfall";
  questions: Question[];
};

export default function QuizTemplate({
  metodology,
  questions,
}: QuizTemplateProps) {
  const router = useRouter();
  const { user } = useAuth();

  const QUIZ_DURATION = 300;

  const [timeLeft, setTimeLeft] = useState<number>(QUIZ_DURATION);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [finished, setFinished] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  useEffect(() => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((curr) => {
        if (curr <= 1) {
          return 0;
        }
        return curr - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      playQuizMusic();   // Música al entrar al quiz

      return () => {
        stopQuizMusic(); // Se apaga al salir del quiz
      };
    }, [])
  );


  function handleSelectAnswer(optionIndex: number) {
    if (showFeedback) return; // Ya respondió, no puede cambiar
    setSelectedAnswer(optionIndex);
  }

  function handleCheckAnswer() {
    if (selectedAnswer === null) return;

    const isCorrectNow = selectedAnswer === currentQuestion.correcta;

    // Sonidos según el resultado
    if (isCorrectNow) {
      playSound(successSound);
    } else {
      playSound(errorSound);
    }

    // Guardar la respuesta del usuario
    setAnswers((prev) => {
      const clone = [...prev];
      clone[currentQuestionIndex] = selectedAnswer;
      return clone;
    });

    // Mostrar el feedback (ya lo tenías)
    setShowFeedback(true);
  }

  function handleContinue() {
    if (isLastQuestion) {
      handleFinishQuiz(false);
    } else {
      // Siguiente pregunta
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  }

  const handleFinishQuiz = useCallback(
    async (timeout = false) => {
      if (finished) return;
      setFinished(true);

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      // Calcular score
      let correct = 0;
      for (let i = 0; i < questions.length; i++) {
        const userAns = answers[i];
        const correctAns = questions[i].correcta;
        if (userAns !== null && userAns === correctAns) {
          correct += 1;
        }
      }
      const score = (correct / questions.length) * 100;
      const roundedScore = Math.round(score);

      try {
        if (!user) {
          console.error("No user logged in");
          return;
        }

        await AsyncStorage.setItem(
          `score_${user.id}_${metodology.toLowerCase()}`,
          roundedScore.toString()
        );
      } catch (error) {
        console.error("Error saving score:", error);
      }

      Alert.alert(
        timeout ? "Tiempo agotado" : "¡Quiz completado!",
        `Tu puntaje fue ${roundedScore}/100\n${correct} de ${questions.length} respuestas correctas`,
        [
          {
            text: "OK",
            onPress: () => {
              router.replace("/(tabs)/home");
            },
          },
        ],
        { cancelable: false }
      );
    },
    [finished, metodology, questions, answers, router, user]
  );

  useEffect(() => {
    if (timeLeft === 0 && !finished) {
      handleFinishQuiz(true);
    }
  }, [timeLeft, finished, handleFinishQuiz]);

  const isCorrect = selectedAnswer === currentQuestion.correcta;

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      edges={["top"]}
    >
      {/* Header con progreso y timer */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 12,
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Barra de progreso */}
        <View style={{ marginBottom: 8 }}>
          <View
            style={{
              height: 10,
              backgroundColor: "#E5E5E5",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                height: "100%",
                width: `${((currentQuestionIndex + 1) / questions.length) * 100
                  }%`,
                backgroundColor: "#58CC02",
              }}
            />
          </View>
          <Text
            style={{
              fontSize: 11,
              color: "#777",
              textAlign: "center",
              marginTop: 4,
            }}
          >
            Pregunta {currentQuestionIndex + 1} de {questions.length}
          </Text>
        </View>

        {/* Timer y Metodología en fila */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1 }} />
          <View
            style={{
              backgroundColor: "#FFE6E6",
              borderRadius: 16,
              paddingHorizontal: 12,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: "700",
                color: "#FF4B4B",
              }}
            >
              {formatTime(timeLeft)}
            </Text>
          </View>
          <Text
            style={{
              flex: 1,
              fontSize: 12,
              fontWeight: "600",
              color: "#5A371C",
              textAlign: "right",
            }}
          >
            {metodology}
          </Text>
        </View>
      </View>

      {/* Contenido scrollable */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#3C3C3C",
            marginBottom: 24,
            lineHeight: 28,
          }}
        >
          {currentQuestion.texto}
        </Text>

        {/* Opciones */}
        <View style={{ marginBottom: 20 }}>
          {currentQuestion.opciones.map((opcion, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = index === currentQuestion.correcta;

            let borderColor = "#E5E5E5";
            let backgroundColor = "#FFFFFF";
            let borderWidth = 2;

            if (showFeedback) {
              if (isSelected && isCorrect) {
                // Usuario seleccionó correctamente
                borderColor = "#58CC02";
                backgroundColor = "#DFF5D0";
              } else if (isSelected && !isCorrect) {
                // Usuario seleccionó incorrectamente
                borderColor = "#FF4B4B";
                backgroundColor = "#FFE6E6";
              } else if (isCorrectOption && !isCorrect) {
                // Mostrar la correcta si el usuario falló
                borderColor = "#58CC02";
                backgroundColor = "#F7FFF3";
              }
            } else if (isSelected) {
              borderColor = "#5A371C";
              backgroundColor = "#F5F0EB";
            }

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => handleSelectAnswer(index)}
                disabled={showFeedback}
                style={{
                  borderWidth: borderWidth,
                  borderColor: borderColor,
                  backgroundColor: backgroundColor,
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 12,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                {/* Indicador visual */}
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    borderWidth: 2,
                    borderColor: showFeedback
                      ? (isSelected && isCorrect) ||
                        (isCorrectOption && !isCorrect)
                        ? "#58CC02"
                        : isSelected
                          ? "#FF4B4B"
                          : "#E5E5E5"
                      : isSelected
                        ? "#5A371C"
                        : "#E5E5E5",
                    backgroundColor: showFeedback
                      ? (isSelected && isCorrect) ||
                        (isCorrectOption && !isCorrect)
                        ? "#58CC02"
                        : isSelected
                          ? "#FF4B4B"
                          : "#FFFFFF"
                      : isSelected
                        ? "#5A371C"
                        : "#FFFFFF",
                    marginRight: 12,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {showFeedback &&
                    ((isSelected && isCorrect) ||
                      (isCorrectOption && !isCorrect)) && (
                      <Text
                        style={{
                          color: "#FFFFFF",
                          fontSize: 18,
                          fontWeight: "700",
                        }}
                      >
                        ✓
                      </Text>
                    )}
                  {showFeedback && isSelected && !isCorrect && (
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 18,
                        fontWeight: "700",
                      }}
                    >
                      ✗
                    </Text>
                  )}
                  {!showFeedback && (
                    <Text
                      style={{
                        color: isSelected ? "#FFFFFF" : "#777",
                        fontSize: 16,
                        fontWeight: "600",
                      }}
                    >
                      {String.fromCharCode(65 + index)}
                    </Text>
                  )}
                </View>

                {/* Texto de la opción */}
                <Text
                  style={{
                    flex: 1,
                    fontSize: 16,
                    color: "#000",
                    fontWeight: "500",
                  }}
                >
                  {opcion}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Panel de feedback */}
        {showFeedback && (
          <View
            style={{
              backgroundColor: isCorrect ? "#DFF5D0" : "#FFE6E6",
              borderRadius: 16,
              padding: 16,
              marginBottom: 20,
              borderLeftWidth: 4,
              borderLeftColor: isCorrect ? "#58CC02" : "#FF4B4B",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: isCorrect ? "#58CC02" : "#FF4B4B",
                marginBottom: 8,
              }}
            >
              {isCorrect ? "¡Correcto!" : "Incorrecto"}
            </Text>
            {currentQuestion.explicacion && (
              <Text
                style={{
                  fontSize: 14,
                  color: "#333",
                  lineHeight: 20,
                }}
              >
                {currentQuestion.explicacion}
              </Text>
            )}
            {!currentQuestion.explicacion && !isCorrect && (
              <Text
                style={{
                  fontSize: 14,
                  color: "#333",
                  lineHeight: 20,
                }}
              >
                La respuesta correcta es:{" "}
                {currentQuestion.opciones[currentQuestion.correcta]}
              </Text>
            )}
          </View>
        )}
      </ScrollView>

      {/* Botón inferior */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingBottom: 20,
          paddingTop: 10,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E5E5E5",
        }}
      >
        {!showFeedback ? (
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={selectedAnswer === null}
            style={{
              backgroundColor: selectedAnswer === null ? "#E5E5E5" : "#5A371C",
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
            }}
            onPress={handleCheckAnswer}
          >
            <Text
              style={{
                color: selectedAnswer === null ? "#999" : "#FFFFFF",
                fontWeight: "700",
                fontSize: 16,
              }}
            >
              VERIFICAR
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: isCorrect ? "#58CC02" : "#5A371C",
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
            }}
            onPress={handleContinue}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "700",
                fontSize: 16,
              }}
            >
              {isLastQuestion ? "FINALIZAR" : "CONTINUAR"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
