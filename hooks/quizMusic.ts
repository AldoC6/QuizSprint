// src/utils/quizMusic.ts
import { quizMusic } from "@/constants/sound";
import { Audio } from "expo-av";

let quizMusicInstance: Audio.Sound | null = null;

export async function playQuizMusic() {
    try {
        if (quizMusicInstance) {
            return; // Ya está sonando, no la duplicamos
        }

        const { sound } = await Audio.Sound.createAsync(quizMusic, {
            isLooping: true,
        });

        quizMusicInstance = sound;
        await quizMusicInstance.playAsync();
    } catch (error) {
        console.log("Error playing quiz music:", error);
    }
}

export async function stopQuizMusic() {
    try {
        if (!quizMusicInstance) return;

        await quizMusicInstance.stopAsync();
        await quizMusicInstance.unloadAsync();
        quizMusicInstance = null;
    } catch (error) {
        console.log("Error stopping quiz music:", error);
    }
}
