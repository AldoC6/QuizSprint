// src/utils/introMusic.ts
import { introSound } from "@/constants/sound";
import { Audio } from "expo-av";

let introMusic: Audio.Sound | null = null;

// Reproduce la música de intro en loop, asegurando SOLO UNA instancia
export async function playIntroMusic() {
  try {
    // Si ya existe una instancia, no creamos otra
    if (introMusic) {
      return;
    }

    const { sound } = await Audio.Sound.createAsync(introSound, {
      isLooping: true,
    });

    introMusic = sound;
    await introMusic.playAsync();
  } catch (error) {
    console.log("Error al reproducir intro:", error);
  }
}

// Detiene y descarga la música de intro
export async function stopIntroMusic() {
  try {
    if (!introMusic) return;

    await introMusic.stopAsync();
    await introMusic.unloadAsync();
    introMusic = null;
  } catch (error) {
    console.log("Error al detener intro:", error);
  }
}
