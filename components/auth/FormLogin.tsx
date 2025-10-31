import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const FormLogin = () => {
    return (
        <View
            style={{
                width: '100%',
                maxWidth: 340,
                padding: 24,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                gap: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3.84,
                elevation: 5,
            }}
        >
            <Text
                style={{
                    fontSize: 28,
                    fontWeight: 'bold',
                    color: '#111827',
                    textAlign: 'center',
                    marginBottom: 12,
                }}
            >
                Bienvenido
            </Text>
            <View>

                <Input
                    label="Usuario"
                    keyboardType="default"
                    iconName="account-circle"
                />

            </View>
            <View>


                <Input
                    secureText={true}
                    label="Contraseña"
                    iconName="lock"
                />
            </View>
            <Button
                text={'Iniciar Sesión'}
                onPress={() => router.push('/(tabs)/home')}
                stylesButton={{
                    height: 50,
                    marginTop: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 8,
                    backgroundColor: '#6B4423'
                }}
                stylesText={{
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: 16,
                }}
                iconName='login'
            />
        </View>
    );
};