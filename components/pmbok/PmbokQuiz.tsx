import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Tipo de pregunta
type Question = {
    id: number;
    texto: string;
    opciones: string[]; // [a, b, c, d]
    correcta: number;   // índice de la opción correcta (0-3)
};

// MOCK: 10 preguntas ejemplo
const QUESTIONS: Question[] = [
    {
        id: 1,
        texto: '¿Cuáles son los cinco grupos de procesos del PMBOK?',
        opciones: [
            'Planeación, Desarrollo, Ejecución, Validación y Cierre',
            'Inicio, Planificación, Ejecución, Monitoreo y Cierre',
            'Inicio, Control, Pruebas, Validación y Cierre',
            'Requisitos, Diseño, Construcción, Pruebas y Mantenimiento'
        ],
        correcta: 1,
    },
    {
        id: 2,
        texto: '¿Qué es un área de conocimiento en PMBOK?',
        opciones: [
            'Un conjunto de herramientas tecnológicas',
            'Un grupo de procesos relacionados por tema',
            'Una metodología de desarrollo ágil',
            'Una fase del ciclo de vida'
        ],
        correcta: 1,
    },
    {
        id: 3,
        texto: '¿Cuál es el objetivo del Acta de Constitución del Proyecto?',
        opciones: [
            'Documentar los requerimientos del usuario',
            'Autorizar formalmente el inicio del proyecto',
            'Estimar los costos iniciales',
            'Asignar recursos humanos'
        ],
        correcta: 1,
    },
    {
        id: 4,
        texto: '¿Qué herramienta se utiliza para identificar riesgos?',
        opciones: [
            'Diagrama de Gantt',
            'Análisis PERT',
            'Tormenta de idead y registro de riesgos',
            'Kanban Board'
        ],
        correcta: 2,
    },
    {
        id: 5,
        texto: 'En PMBOK, ¿qué mide la línea base del alcance?',
        opciones: [
            'El presupuesto del proyecto',
            'El tiempo planificado',
            'Lo que se puede entregar',
            'La calidad de los entregables'
        ],
        correcta: 2,
    },
    {
        id: 6,
        texto: '¿Cuál es el propósito de la gestión de interesados (stakeholders)',
        opciones: [
            'Reducir los costos',
            'Alinear expectativas y mantener comunicación',
            'Acelerar la ejecución',
            'Sustituir al director del proyecto'
        ],
        correcta: 1,
    },
    {
        id: 7,
        texto: '¿Qué proceso pertenece al grupo de “Monitoreo y Control”?',
        opciones: [
            'Crear el acta de constitutiva',
            'Controlar el cronograma',
            'Desarrollar el plan del proyecto',
            'Cierre del proyecto'
        ],
        correcta: 1,
    },
    {
        id: 8,
        texto: '¿Qué herramienta se usa para mostrar la relación entre actividades?',
        opciones: [
            'Diagrama de red (PERT/CPM)',
            'Histograma',
            'Matriz de comunicación',
            'Arbol de decisión'
        ],
        correcta: 0,
    },
    {
        id: 9,
        texto: '¿Qué componente define el costo total estimado del proyecto?',
        opciones: [
            'Presupuesto',
            'Linea base del costo',
            'Estimado de recursos',
            'Curva S'
        ],
        correcta: 1,
    },
    {
        id: 10,
        texto: '¿Qué representa la triple restricción en PMBOK?',
        opciones: [
            'Costo, tiempo y alcance',
            'Costo, tiempo y comunicación',
            'Calidad, liderazgo y riesgos',
            'Alcance, control y calidad'
        ],
        correcta: 0,
    },
];

// formatea segundos -> "mm:ss"
function formatTime(totalSeconds: number) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    const mm = m < 10 ? `0${m}` : `${m}`;
    const ss = s < 10 ? `0${s}` : `${s}`;
    return `${mm}:${ss}`;
}

export default function PmbokQuiz() {
    const router = useRouter();


    const QUIZ_DURATION = 300;

    const [timeLeft, setTimeLeft] = useState<number>(QUIZ_DURATION);


    const [finished, setFinished] = useState(false);


    const [answers, setAnswers] = useState<(number | null)[]>(
        Array(QUESTIONS.length).fill(null)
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


    useEffect(() => {
        if (timeLeft === 0 && !finished) {
            handleFinishQuiz(true);
        }
    }, [timeLeft, finished]);

    function calculateScore() {
        let correct = 0;
        for (let i = 0; i < QUESTIONS.length; i++) {
            const userAns = answers[i];
            const correctAns = QUESTIONS[i].correcta;
            if (userAns !== null && userAns === correctAns) {
                correct += 1;
            }
        }
        const score = (correct / QUESTIONS.length) * 100;
        return Math.round(score);
    }

    function handleSelect(questionIndex: number, optionIndex: number) {
        setAnswers((prev) => {
            const clone = [...prev];
            clone[questionIndex] = optionIndex;
            return clone;
        });
    }

    // finish quiz (puede ser manual o por timeout)
    function handleFinishQuiz(timeout = false) {
        if (finished) return; // ya terminamos, no repitas
        setFinished(true);

        // detén el intervalo
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        const score = calculateScore();

        Alert.alert(
            timeout ? 'Tiempo agotado' : 'Quiz enviado',
            `Tu puntaje fue ${score}/100`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        // navega de vuelta a la lista de quizes
                        router.replace('/(tabs)/home');
                    },
                },
            ],
            { cancelable: false }
        );
    }

    return (
        <SafeAreaView>
            {/* Header: timer */}
            <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
                <View
                    style={{
                        alignSelf: 'center',
                        backgroundColor: '#D9D9D9',
                        borderRadius: 4,
                        paddingHorizontal: 10,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 14,
                            fontWeight: '600',
                            color: '#000',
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
                    fontWeight: '700',
                    color: '#000',
                    textAlign: 'center',
                    marginBottom: 16,
                }}
            >
                Metodología PMBOK
            </Text>

            <View style={{
                height: '95%'
            }}>


                {/* Preguntas */}
                <FlatList
                    data={QUESTIONS}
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
                                    fontWeight: '600',
                                    color: '#000',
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
                                            flexDirection: 'row',
                                            alignItems: 'flex-start',
                                            marginBottom: 6,
                                            backgroundColor: isSelected ? '#EEE' : 'transparent',
                                            borderRadius: 4,
                                            paddingVertical: 4,
                                            paddingHorizontal: 4,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                fontWeight: '500',
                                                color: '#000',
                                                marginRight: 6,
                                            }}
                                        >
                                            {String.fromCharCode(97 + opcionIndex)}){/* a), b), ... */}
                                        </Text>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                color: '#000',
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
                                    backgroundColor: '#5A371C',
                                    borderRadius: 24,
                                    paddingVertical: 12,
                                    alignItems: 'center',
                                }}
                                onPress={() => handleFinishQuiz(false)}
                            >
                                <Text
                                    style={{
                                        color: '#FFFFFF',
                                        fontWeight: '600',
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
