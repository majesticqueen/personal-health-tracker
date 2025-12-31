import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Dashboard() {
  const router = useRouter();

  const today = new Date().toLocaleDateString();

  return (
    <View style={styles.container}>
      <Text style={styles.date}>Today: {today}</Text>

      <View style={styles.card}>
        <Text>💧 Water: 0 glasses</Text>
        <Button title="Log Water" onPress={() => router.push('/log')} />
      </View>

      <View style={styles.card}>
        <Text>🚶 Steps: 0</Text>
        <Button title="Log Steps" onPress={() => router.push('/log')} />
      </View>

      <View style={styles.card}>
        <Text>😴 Sleep: 0 hours</Text>
        <Button title="Log Sleep" onPress={() => router.push('/log')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  date: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#ccc',
  },
});
