// components/ImageCard.tsx
import React from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const imageWidth = (screenWidth / 3) - 10; // Adjust 10 for desired spacing

export const ImageCard = ({ uri, progress }: { uri: string; progress: number }) => (
  <View>
    <Image source={{ uri }} style={styles.image} />
    <Text>Progreso: {progress}%</Text>
  </View>
);

// Definición de estilos usando StyleSheet
const styles = StyleSheet.create({
    image: {
      width: imageWidth,
      height: imageWidth, // Maintain aspect ratio for square images
      marginVertical: 5,
    }
  });