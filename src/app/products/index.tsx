import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Produtos() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Loja Vitual</Text>
      <Text>
        Produto 1
      </Text>
      <Text>
        Produto 2
      </Text>
      <Text>
        Produto 3
      </Text>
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
