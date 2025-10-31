import HomeAccount from '@/components/account/HomeAccount'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
                <HomeAccount />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default index