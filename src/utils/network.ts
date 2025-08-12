// utils/network.ts
import {useRef} from 'react';
import NetInfo from '@react-native-community/netinfo';

// Validamos si esta onLine la aplicacion
export const isOnline = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();
  return state.isConnected === true && state.isInternetReachable === true;
};


// Monitorea los cambios en la conexion a internet
export const useNetworkSync = (onReconnect: () => void) => {
  const wasOffline = useRef(true);

    NetInfo.addEventListener(state => {
      const online = state.isConnected && state.isInternetReachable;

      if (online && wasOffline.current) {
        wasOffline.current = false;
        
        setTimeout(() => {
          console.log('✅ Internet disponible. Ejecutando acción...');
          onReconnect(); // Acción cuando se detecta reconexión
        }, 2000)
      }
      
      if(!online) {
        console.log('❌ Sin Internet Internet.');
        wasOffline.current = true;
      }
    });
};
