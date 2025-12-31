import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function LogActivity() {
  const router = useRouter();
  const [type, setType] = useState('');
  const [value, setValue] = useState('');

  const saveActivity = async () => {
    if (!type || !value) {
      Alert.alert('Please fill all fields');
      return;
    }

    const newActivity = {
      type,
      value,
      time: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
    };

    const existing = await AsyncStorage.getItem('activities');
    const list = existing ? JSON.parse(existing) : [];
    list.push(newActivity);
    await AsyncStorage.setItem('activities', JSON.stringify(list));

    Alert.alert('Saved!');
    router.back(); // go back to Dashboard
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Activity Type (water/steps/sleep)</Text>
      <TextInput
        style={styles.input}
        onChangeText={setType}
        value={type}
        placeholder="Enter type"
      />

      <Text style={styles.label}>Value / Amount</Text>
      <TextInput
        style={styles.input}
        onChangeText={setValue}
        value={value}
        keyboardType="numeric"
        placeholder="Enter value"
      />

      <Button title="Save Activity" onPress={saveActivity} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  label: { marginTop:10 },
  input: { borderWidth:1, padding:8, marginBottom:10, borderRadius:5 },
});
