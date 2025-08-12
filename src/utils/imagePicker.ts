// utils/imagePicker.ts
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

export const pickImageFromLibrary = async () => {
  const result = await launchImageLibrary({ mediaType: 'photo' });
  return result.assets?.[0];
};

export const takePhotoWithCamera = async () => {
  const result = await launchCamera({ mediaType: 'photo' });
  return result.assets?.[0];
};
