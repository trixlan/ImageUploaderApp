// storage/imageStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFS from 'react-native-fs';

// Metodos para guardar en memoria las imagenes
const KEY = 'PENDING_IMAGES';

export const savePendingImage = async (image: any) => {
  const existing = await AsyncStorage.getItem(KEY);
  const images = existing ? JSON.parse(existing) : [];
  images.push(image);
  await AsyncStorage.setItem(KEY, JSON.stringify(images));
};

export const getPendingImages = async () => {
  const stored = await AsyncStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : [];
};

export const clearPendingImages = async () => {
  await AsyncStorage.removeItem(KEY);
};


// Metodos para guardar de forma persistente las imagenes
const IMAGES_DIR = `${RNFS.DocumentDirectoryPath}/images`;

export const ensureImageDir = async () => {
  const exists = await RNFS.exists(IMAGES_DIR);
  if (!exists) {
    await RNFS.mkdir(IMAGES_DIR);
  }
};

export const saveImage = async (imageUri: string): Promise<string> => {
  await ensureImageDir();

  const filename = imageUri.split('/').pop();
  const destPath = `${IMAGES_DIR}/${filename}`;

  await RNFS.copyFile(imageUri, destPath);

  return `file://${destPath}`;
};

export const getSavedImages = async (): Promise<string[]> => {
  await ensureImageDir();
  const files = await RNFS.readDir(IMAGES_DIR);
  return files.map(file => `file://${file.path}`);
};

export const deleteImage = async (filename: string): Promise<void> => {
  const path = `${IMAGES_DIR}/${filename}`;
  const exists = await RNFS.exists(path);
  if (exists) {
    await RNFS.unlink(path);
  }
};
