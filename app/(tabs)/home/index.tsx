import ListQuizes from '@/components/quizes/ListQuizes';
import { Image, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {


    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <View
                    style={{
                        alignItems: 'center',
                    }}
                >
                    <Image
                        style={{
                            width: 500,
                            height: 120,
                            resizeMode: 'contain',
                        }}
                        source={require('@/assets/images/oso.png')} // reemplaza con tu ruta real
                    />

                    {/* Texto de sección */}
                    <Text
                        style={{
                            fontSize: 22,
                            fontWeight: '700',
                            color: '#000',
                            textAlign: 'center',
                            marginTop: 15,
                        }}
                    >
                        Quizes disponibles
                    </Text>
                </View>

                <ListQuizes />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
