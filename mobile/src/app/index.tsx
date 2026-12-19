import { Text, View, StyleSheet } from "react-native";
import { useEffect, useState } from 'react';
import { API_URL } from '../config/env';

export default function Index() {
  const [etat, setEtat] = useState('Test en cours…');

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((r) => r.json())
      .then((j) => setEtat(JSON.stringify(j)))
      .catch((e) => setEtat(`Erreur : ${e.message}`));
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 18, fontWeight: '600' }}>Falco Livraison</Text>
      <Text style={{ marginTop: 12 }}>{etat}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
