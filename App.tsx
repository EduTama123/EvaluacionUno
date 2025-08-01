//Componente Ract Native
//rafc + tab
import React from 'react'

import { SafeAreaView } from 'react-native-safe-area-context';
import { EjercicioUnoScreen } from './src/screens/EjercucioUnoScreen';
import { EjercicioDosScreen } from './src/screens/EjercucioDosScreen';
import { EjercicioTresScreen } from './src/screens/EjercucioTresScreen';
import { EjercicioCuatroScreen } from './src/screens/EjercucioCuatroScreen';
import { EjercicioCincoScreen } from './src/screens/EjercucioCincoScreen';
import { EjercicioSeisScreen } from './src/screens/EjercucioSeisScreen';
import { EjercicioSieteScreen } from './src/screens/EjercucioSieteScreen';
import { EjercicioOchoScreen } from './src/screens/EjercucioOchoScreen';
import { EjercicioNueveScreen } from './src/screens/EjercucioNueveScreen';
import { EjercicioDiezScreen } from './src/screens/EjercucioDiezScreen';




//los estilos en react son reconocidos como objetos, por eso se usa {{}}
export const App = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      {/* <EjercicioUnoScreen/> */}
      {/* <EjercicioDosScreen/> */}
      {/* <EjercicioTresScreen/> */}
      {/* <EjercicioCuatroScreen/> */}
      {/* <EjercicioCincoScreen/> */}
      {/* <EjercicioSeisScreen/> */}
      {/* <EjercicioSieteScreen/> */}
      {/* <EjercicioOchoScreen/> */}
      {/* <EjercicioNueveScreen/> */}
      <EjercicioDiezScreen/>
    </SafeAreaView>
  )
}

export default App;