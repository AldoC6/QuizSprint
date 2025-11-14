// src/hooks/useSound.ts
import { Audio, type AVPlaybackSource } from "expo-av";

export async function playSound(source: AVPlaybackSource) {
    try {
        const { sound } = await Audio.Sound.createAsync(source);
        await sound.playAsync();

        sound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded && status.didJustFinish) {
                sound.unloadAsync();
            }
        });
    } catch (error) {
        console.log("Error reproduciendo sonido:", error);
    }
}
