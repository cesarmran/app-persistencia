import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '@react-native-community/slider';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function ColorScreen() {
  const [red, setRed] = useState(255);
  const [green, setGreen] = useState(255);
  const [blue, setBlue] = useState(255);

  // Al iniciar, carga valores guardados (si existen)
  useEffect(() => {
    AsyncStorage.getItem('color').then((data) => {
      if (data) {
        const { r, g, b } = JSON.parse(data);
        setRed(r);
        setGreen(g);
        setBlue(b);
      }
    });
  }, []);

  // Cuando cambie algún valor, guarda automáticamente
  useEffect(() => {
    AsyncStorage.setItem('color', JSON.stringify({ r: red, g: green, b: blue }));
  }, [red, green, blue]);

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: `rgb(${red},${green},${blue})`,
      padding: 24,
    }}>
      <Text style={{ fontSize: 18, marginBottom: 12 }}>Personaliza el color de fondo</Text>
      <Text>Rojo: {red}</Text>
      <Slider
        minimumValue={0}
        maximumValue={255}
        value={red}
        onValueChange={v => setRed(Math.round(v))}
        style={{ width: 220 }}
        minimumTrackTintColor="red"
      />
      <Text>Verde: {green}</Text>
      <Slider
        minimumValue={0}
        maximumValue={255}
        value={green}
        onValueChange={v => setGreen(Math.round(v))}
        style={{ width: 220 }}
        minimumTrackTintColor="green"
      />
      <Text>Azul: {blue}</Text>
      <Slider
        minimumValue={0}
        maximumValue={255}
        value={blue}
        onValueChange={v => setBlue(Math.round(v))}
        style={{ width: 220 }}
        minimumTrackTintColor="blue"
      />
    </View>
  );
}
