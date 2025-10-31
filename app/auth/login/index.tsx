import { HomeLogin } from '@/components/auth/HomeLogin'
import React from 'react'
import { View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

export default function index() {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
                <View>
                    <HomeLogin />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}