// screens/HomeScreen.tsx
import React, { useState } from 'react';
import { TouchableOpacity, View, ScrollView, StyleSheet, Text } from 'react-native';
import { pickImageFromLibrary, takePhotoWithCamera } from '../utils/imagePicker';
import { uploadImage } from '../services/uploadService';
import { isOnline, useNetworkSync } from '../utils/network';
import { savePendingImage, getPendingImages, clearPendingImages } from '../storage/imageStorage';
import { ImageCard } from '../components/ImageCard';
import { saveImage, getSavedImages } from "../storage/imageStorage";

export const HomeScreen = () => {
  const [images, setImages] = useState<any[]>([]);
  const [savedImages, setSavedImages] = useState<string[]>([]);
  const [progressMap, setProgressMap] = useState<{ [uri: string]: number }>({});

  // Abre la camara o la biblioteca de imagenes, 
  // sube la imagen si esta conectado a internet
  // guarda la imagen en pendientes en cache si no esta conectado
  const handleImage = async (fromCamera: boolean) => {
    const image = fromCamera ? await takePhotoWithCamera() : await pickImageFromLibrary();
    if (!image?.uri) return;
    
    if (await isOnline()) {
      await uploadImage(image.uri, percent => {
        setProgressMap(prev => ({ ...prev, [image.uri!]: percent }));
      });
    } else {
      await savePendingImage(image);
    }

    // Imagenes en memoria
    setImages(prev => [...prev, image]);

    try {
      const savedPath = await saveImage(image.uri);
      console.log('✅ Imagen guardada', savedPath);
      loadSavedImages();
    } catch (err) {
      console.error('❌ Error al guardar imagen', err);
    }
  };

  const loadSavedImages = async () => {
    const images = await getSavedImages();
    setSavedImages(images);
  };

  const uploadPendingImages = async () => {
    if (!(await isOnline())) return;

    const pending = await getPendingImages();
    for (const image of pending) {
      await uploadImage(image.uri, percent => {
        setProgressMap(prev => ({ ...prev, [image.uri]: percent }));
      });
    }
    await clearPendingImages();
  };

  // Iniciamos el monitor de conexion
  useNetworkSync(uploadPendingImages);
  // Cargamos las imagenes guardadas
  loadSavedImages();

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={{flexDirection: 'row'}}>
            <TouchableOpacity style={styles.button} onPress={() => handleImage(true)}>
                <Text>Tomar foto</Text>  
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => handleImage(false)}>
                <Text>Seleccionar foto</Text>  
            </TouchableOpacity>
        </View>
        <View style={styles.imageContainer}>
          {savedImages.map(img => (
            <ImageCard key={img} uri={img} progress={progressMap[img] || 0} />
          ))}
        </View>
    </ScrollView>
  );
};

// Definición de estilos usando StyleSheet
const styles = StyleSheet.create({
    button: {
      margin: 10,
      padding: 10,
      backgroundColor: '#f5f5f5',
    },
    scrollViewContent: {
      paddingVertical: 10,
    },
    imageContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-around', // Distribute images evenly
    }
  });
