import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    ScrollView,
    TouchableWithoutFeedback,
    View
} from 'react-native';
import { FormLogin } from './FormLogin';



export const HomeLogin = () => {
    return (
        <View>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView
                >
                    <ScrollView
                        contentContainerStyle={{
                            flexGrow: 1,
                            justifyContent: 'center',
                            alignItems: 'center',
                            paddingHorizontal: 20,
                            paddingVertical: 30,
                        }}
                        keyboardShouldPersistTaps="handled"
                    >
                        <Image
                            style={{
                                width: 250,
                                height: 250,
                                marginBottom: 40,
                            }}
                            resizeMode="contain"
                            source={require('@/assets/images/oso.png')}
                        />
                        <FormLogin />
                    </ScrollView>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </View>
    );
};