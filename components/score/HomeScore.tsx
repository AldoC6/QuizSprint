import { useAuth } from "@/context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScoreItem = {
  id: string;
  titulo: string;
  puntaje: number; // 0 a 100
};

const INITIAL_SCORES: ScoreItem[] = [
  { id: "pmbok", titulo: "Metodología PMBOK", puntaje: 0 },
  { id: "scrum", titulo: "Metodología SCRUM", puntaje: 0 },
  { id: "waterfall", titulo: "Metodología Waterfall", puntaje: 0 },
  { id: "kanban", titulo: "Metodología Kanban", puntaje: 0 },
];

function getAverage(scores: ScoreItem[]) {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((acc, item) => acc + item.puntaje, 0);
  return Math.round(sum / scores.length);
}

export default function PuntajeScreen() {
  const [scores, setScores] = useState<ScoreItem[]>(INITIAL_SCORES);
  const [selectedId, setSelectedId] = useState<string>("");
  const { user } = useAuth();

  useEffect(() => {
    const loadScores = async () => {
      if (!user) return;

      const loadedScores = await Promise.all(
        INITIAL_SCORES.map(async (item) => {
          try {
            // Cargar puntuación específica del usuario
            const storedScore = await AsyncStorage.getItem(
              `score_${user.id}_${item.id}`
            );
            return {
              ...item,
              puntaje: storedScore ? parseInt(storedScore, 10) : 0,
            };
          } catch (error) {
            console.error(`Error loading score for ${item.id}:`, error);
            return item;
          }
        })
      );
      setScores(loadedScores);
    };
    loadScores();
  }, [user]);

  useEffect(() => {
    if (scores.length > 0) {
      setSelectedId(scores[0].id);
    }
  }, [scores]);

  const promedio = getAverage(scores);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 16,
          paddingTop: 16,
        }}
      >
        {/* Título */}
        <Text
          style={{
            fontSize: 22,
            fontWeight: "600",
            color: "#000",
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          Mis puntajes
        </Text>

        {/* Lista */}
        <FlatList
          data={scores}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => {
            const isSelected = item.id === selectedId;

            return (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setSelectedId(item.id);
                }}
                style={{
                  backgroundColor: "#D9D9D9",
                  borderRadius: 4,
                  paddingVertical: 12,
                  paddingHorizontal: 12,
                  borderWidth: 2,
                  borderColor: isSelected ? "#0077FF" : "transparent",
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: "#000",
                  }}
                >
                  {item.titulo} - Puntaje {item.puntaje}/100
                </Text>
              </TouchableOpacity>
            );
          }}
          ListFooterComponent={() => (
            <View
              style={{
                alignItems: "center",
                marginTop: 32,
                marginBottom: 24,
              }}
            >
              <View
                style={{
                  backgroundColor: "#D9D9D9",
                  borderRadius: 4,
                  paddingVertical: 16,
                  paddingHorizontal: 20,
                  minWidth: 260,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#000",
                    marginBottom: 8,
                    textAlign: "center",
                  }}
                >
                  Promedio total:
                </Text>
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: "#000",
                    textAlign: "center",
                  }}
                >
                  {promedio}/100
                </Text>
              </View>
            </View>
          )}
          contentContainerStyle={{
            paddingBottom: 40,
          }}
        />
      </View>
    </SafeAreaView>
  );
}
