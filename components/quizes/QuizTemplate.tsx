import { useAuth } from "@/context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Tipo de pregunta
export type Question = {
  id: number;
  texto: string;
  opciones: string[]; // [a, b, c, d]
  correcta: number; // índice de la opción correcta (0-3)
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

  const [finished, setFinished] = useState(false);

  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (intervalRef.current) return; // evita crear más de un interval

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

  function handleSelect(questionIndex: number, optionIndex: number) {
    setAnswers((prev) => {
      const clone = [...prev];
      clone[questionIndex] = optionIndex;
      return clone;
    });
  }

  const handleFinishQuiz = useCallback(
    async (timeout = false) => {
      if (finished) return; // ya terminamos, no repitas
      setFinished(true);

      // detén el intervalo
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

      // Guardar el puntaje en AsyncStorage por usuario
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
        timeout ? "Tiempo agotado" : "Quiz enviado",
        `Tu puntaje fue ${roundedScore}/100`,
        [
          {
            text: "OK",
            onPress: () => {
              // navega de vuelta a la lista de quizes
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

  return (
    <SafeAreaView>
      {/* Header: timer */}
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <View
          style={{
            alignSelf: "center",
            backgroundColor: "#D9D9D9",
            borderRadius: 4,
            paddingHorizontal: 10,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#000",
            }}
          >
            Tiempo restante: {formatTime(timeLeft)}
          </Text>
        </View>
      </View>

      {/* Título */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          color: "#000",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        Metodología {metodology}
      </Text>

      <View
        style={{
          height: "95%",
        }}
      >
        {/* Preguntas */}
        <FlatList
          data={questions}
          keyExtractor={(q) => q.id.toString()}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 24,
          }}
          renderItem={({ item, index }) => (
            <View style={{ marginBottom: 24 }}>
              {/* enunciado */}
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#000",
                  marginBottom: 8,
                }}
              >
                {index + 1}.- {item.texto}
              </Text>

              {/* opciones */}
              {item.opciones.map((opcion, opcionIndex) => {
                const isSelected = answers[index] === opcionIndex;

                return (
                  <TouchableOpacity
                    key={opcionIndex}
                    activeOpacity={0.7}
                    onPress={() => handleSelect(index, opcionIndex)}
                    style={{
                      flexDirection: "row",
                      alignItems: "flex-start",
                      marginBottom: 6,
                      backgroundColor: isSelected ? "#EEE" : "transparent",
                      borderRadius: 4,
                      paddingVertical: 4,
                      paddingHorizontal: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: "500",
                        color: "#000",
                        marginRight: 6,
                      }}
                    >
                      {String.fromCharCode(97 + opcionIndex)})
                      {/* a), b), ... */}
                    </Text>
                    <Text
                      style={{
                        fontSize: 15,
                        color: "#000",
                        flexShrink: 1,
                      }}
                    >
                      {opcion}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
          ListFooterComponent={
            <View style={{ marginTop: 8, marginBottom: 40 }}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={{
                  backgroundColor: "#5A371C",
                  borderRadius: 24,
                  paddingVertical: 12,
                  alignItems: "center",
                }}
                onPress={() => handleFinishQuiz(false)}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "600",
                    fontSize: 16,
                  }}
                >
                  Enviar quiz
                </Text>
              </TouchableOpacity>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}
