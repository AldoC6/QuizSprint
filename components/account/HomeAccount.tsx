import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeAccount() {
    // Este nombre luego lo jalas desde auth / perfil
    const username = 'Juan';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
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
                        fontSize: 20,
                        fontWeight: '600',
                        color: '#000',
                        textAlign: 'center',
                        marginBottom: 20,
                    }}
                >
                    Mi cuenta
                </Text>

                {/* Avatar + Bienvenida */}
                <View
                    style={{
                        alignItems: 'center',
                        marginBottom: 24,
                    }}
                >
                    <View
                        style={{
                            width: 80,
                            height: 80,
                            borderRadius: 40,
                            backgroundColor: '#E5E5E5', // gris clarito
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 12,
                        }}
                    >
                        {/* Icono de perfil genérico */}
                        <Ionicons name="person" size={48} color="#7A7A7A" />
                    </View>

                    <Text
                        style={{
                            fontSize: 18,
                            fontWeight: '600',
                            color: '#000',
                            textAlign: 'center',
                        }}
                    >
                        Bienvenido {username}
                    </Text>
                </View>

                {/* Botones de acciones */}
                <View
                    style={{
                        gap: 12,
                    }}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={{
                            backgroundColor: '#5A371C', // café
                            borderRadius: 24,
                            paddingVertical: 12,
                            paddingHorizontal: 16,
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            // TODO navegar a "Cambiar Contraseña"
                            // router.push('/cuenta/cambiar-contrasena')
                        }}
                    >
                        <Text
                            style={{
                                color: '#FFFFFF',
                                fontWeight: '600',
                                fontSize: 14,
                                textAlign: 'center',
                            }}
                        >
                            Cambiar Contraseña
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={{
                            backgroundColor: '#5A371C',
                            borderRadius: 24,
                            paddingVertical: 12,
                            paddingHorizontal: 16,
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            // TODO navegar a "Cambiar Nombre de Usuario"
                        }}
                    >
                        <Text
                            style={{
                                color: '#FFFFFF',
                                fontWeight: '600',
                                fontSize: 14,
                                textAlign: 'center',
                            }}
                        >
                            Cambiar Nombre de Usuario
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={{
                            backgroundColor: '#5A371C',
                            borderRadius: 24,
                            paddingVertical: 12,
                            paddingHorizontal: 16,
                            alignItems: 'center',
                        }}
                        onPress={() => {
                            // TODO navegar a "Cambiar Correo Electrónico"
                        }}
                    >
                        <Text
                            style={{
                                color: '#FFFFFF',
                                fontWeight: '600',
                                fontSize: 14,
                                textAlign: 'center',
                            }}
                        >
                            Cambiar Correo Electrónico
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Botón Cerrar Sesión al fondo */}
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'flex-end',
                        paddingBottom: 32,
                    }}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={{
                            backgroundColor: '#5A371C',
                            borderRadius: 24,
                            paddingVertical: 14,
                            paddingHorizontal: 16,
                            alignItems: 'center',
                        }}
                        onPress={() => {

                            router.push('/auth/login')
                            // TODO: lógica de logout
                            // signOut()
                        }}
                    >
                        <Text
                            style={{
                                color: '#FFFFFF',
                                fontWeight: '600',
                                fontSize: 15,
                                textAlign: 'center',
                            }}
                        >
                            Cerrar Sesión
                        </Text>

                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
