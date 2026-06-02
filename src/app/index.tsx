import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Inicio() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Loja Vitual</Text>

    <Link href="./products" asChild>
      <Pressable>
         <Text>Veja nossos produtos</Text>
      </Pressable>
    </Link>

     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    padding:8,
    fontSize: 30
  }
});
