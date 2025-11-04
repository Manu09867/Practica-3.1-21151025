import { createDrawerNavigator } from '@react-navigation/drawer';
import React, { useState } from 'react';
import Destinos from './drawer/Destinos';
import FormScreen from './drawer/FormScreen';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { StyleSheet, Text } from 'react-native';

const Drawer = createDrawerNavigator();

export default function Layout() {
  const [toolbarColor, setToolbarColor] = useState('#ff3d00');

  return (
    <GluestackUIProvider mode="dark">
      <Drawer.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: toolbarColor },
          headerTintColor: '#fff',
          headerTitle: (props) => (
            <Text style={styles.headerTitle}>Marlon Manuel Ruiz Mendoza</Text>
          ),
          drawerStyle: {
            backgroundColor: '#fff0f5',
          },
          drawerLabelStyle: {
            color: '#000',
            fontWeight: 'bold',
            fontSize: 16,
          },
        }}
      >
        <Drawer.Screen name="Formulario" component={FormScreen} />
        <Drawer.Screen name="Ruta 2" component={Destinos} />
      </Drawer.Navigator>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
