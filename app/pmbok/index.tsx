import PmbokQuiz from '@/components/pmbok/PmbokQuiz'
import React from 'react'
import { View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
                <View>
                    <PmbokQuiz />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default index