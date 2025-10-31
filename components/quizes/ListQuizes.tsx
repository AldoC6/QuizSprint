import { useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function ListQuizes() {
    const router = useRouter();

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={{
                        paddingHorizontal: 16,
                        paddingBottom: 32,
                        paddingTop: 20,
                        gap: 16,
                    }}
                >
                    {/* === QUIZ PMBOK === */}
                    <View
                        style={{
                            backgroundColor: '#EFEFEF',
                            borderRadius: 4,
                            paddingHorizontal: 12,
                            paddingVertical: 16,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                color: '#000',
                                textAlign: 'center',
                                marginBottom: 8,
                            }}
                        >
                            Metodología PMBOK
                        </Text>

                        <Text
                            style={{
                                fontSize: 13,
                                lineHeight: 18,
                                color: '#000',
                                textAlign: 'left',
                            }}
                        >
                            Es un marco de referencia con las mejores prácticas, procesos y conocimientos
                            para la gestión de proyectos, publicado por el Project Management Institute (PMI).
                            Su objetivo es estandarizar el lenguaje y los procesos, pero es flexible y se puede
                            adaptar a diferentes metodologías como Agile, Waterfall o enfoques híbridos,
                            según las necesidades de cada proyecto.
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={{
                                backgroundColor: '#5A371C',
                                borderRadius: 24,
                                paddingVertical: 10,
                                paddingHorizontal: 16,
                                marginTop: 16,
                                alignItems: 'center',
                            }}
                            onPress={() => {
                                router.push('/pmbok');
                            }}
                        >
                            <Text
                                style={{
                                    color: '#FFFFFF',
                                    fontWeight: '600',
                                    fontSize: 14,
                                }}
                            >
                                Ingresar al quiz
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* === QUIZ SCRUM === */}
                    <View
                        style={{
                            backgroundColor: '#EFEFEF',
                            borderRadius: 4,
                            paddingHorizontal: 12,
                            paddingVertical: 16,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                color: '#000',
                                textAlign: 'center',
                                marginBottom: 8,
                            }}
                        >
                            Metodología SCRUM
                        </Text>

                        <Text
                            style={{
                                fontSize: 13,
                                lineHeight: 18,
                                color: '#000',
                                textAlign: 'left',
                            }}
                        >
                            Es un marco de trabajo ágil para la gestión de proyectos que divide el trabajo
                            en ciclos cortos y repetitivos llamados sprints. Se basa en la colaboración,
                            la autogestión del equipo y la mejora continua para abordar problemas complejos
                            de manera eficiente y flexible, entregando incrementos de valor de forma regular.
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={{
                                backgroundColor: '#5A371C',
                                borderRadius: 24,
                                paddingVertical: 10,
                                paddingHorizontal: 16,
                                marginTop: 16,
                                alignItems: 'center',
                            }}
                            onPress={() => {
                                router.push('/scrum');
                            }}
                        >
                            <Text
                                style={{
                                    color: '#FFFFFF',
                                    fontWeight: '600',
                                    fontSize: 14,
                                }}
                            >
                                Ingresar al quiz
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* === QUIZ KANBAN === */}
                    <View
                        style={{
                            backgroundColor: '#EFEFEF',
                            borderRadius: 4,
                            paddingHorizontal: 12,
                            paddingVertical: 16,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                color: '#000',
                                textAlign: 'center',
                                marginBottom: 8,
                            }}
                        >
                            Metodología Kanban
                        </Text>

                        <Text
                            style={{
                                fontSize: 13,
                                lineHeight: 18,
                                color: '#000',
                                textAlign: 'left',
                            }}
                        >
                            Es un sistema visual de gestión de proyectos ágil que se centra en optimizar
                            el flujo de trabajo y mejorar la eficiencia. Se basa en un tablero visual
                            con columnas que representan las etapas del proceso y tarjetas que muestran
                            las tareas a través de estas columnas.
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={{
                                backgroundColor: '#5A371C',
                                borderRadius: 24,
                                paddingVertical: 10,
                                paddingHorizontal: 16,
                                marginTop: 16,
                                alignItems: 'center',
                            }}
                            onPress={() => {
                                router.push('/kanban');
                            }}
                        >
                            <Text
                                style={{
                                    color: '#FFFFFF',
                                    fontWeight: '600',
                                    fontSize: 14,
                                }}
                            >
                                Ingresar al quiz
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* === QUIZ WATERFALL === */}
                    <View
                        style={{
                            backgroundColor: '#EFEFEF',
                            borderRadius: 4,
                            paddingHorizontal: 12,
                            paddingVertical: 16,
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                color: '#000',
                                textAlign: 'center',
                                marginBottom: 8,
                            }}
                        >
                            Metodología Waterfall
                        </Text>

                        <Text
                            style={{
                                fontSize: 13,
                                lineHeight: 18,
                                color: '#000',
                                textAlign: 'left',
                            }}
                        >
                            Es un enfoque de gestión de proyectos secuencial y lineal donde cada fase
                            debe completarse antes de avanzar a la siguiente. Normalmente incluye etapas
                            como: análisis de requisitos, diseño, implementación, verificación y
                            mantenimiento, y se utiliza sobre todo en proyectos con requisitos muy claros
                            y poco cambiantes, como en la manufactura o construcción.
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={{
                                backgroundColor: '#5A371C',
                                borderRadius: 24,
                                paddingVertical: 10,
                                paddingHorizontal: 16,
                                marginTop: 16,
                                alignItems: 'center',
                            }}
                            onPress={() => {
                                router.push('/waterfall');
                            }}
                        >
                            <Text
                                style={{
                                    color: '#FFFFFF',
                                    fontWeight: '600',
                                    fontSize: 14,
                                }}
                            >
                                Ingresar al quiz
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
