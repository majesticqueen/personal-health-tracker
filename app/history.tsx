import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';

export default function History() {
  const [activities, setActivities] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadActivities = async () => {
    const data = await AsyncStorage.getItem('activities');
    setActivities(data ? JSON.parse(data) : []);
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadActivities();
    setRefreshing(false);
  };

  // Group activities by date
  const grouped = activities.reduce((acc, curr) => {
    acc[curr.date] = acc[curr.date] || [];
    acc[curr.date].push(curr);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort((a,b)=> new Date(b)-new Date(a));

  return (
    <FlatList
      data={dates}
      keyExtractor={(item)=>item}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      renderItem={({item: date})=>(
        <View style={styles.dateSection}>
          <Text style={styles.date}>{date}</Text>
          {grouped[date].map((act, i)=>(
            <Text key={i}>{act.type}: {act.value} at {act.time}</Text>
          ))}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  dateSection: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ccc'
  },
  date: {
    fontWeight: 'bold',
    marginBottom: 5
  }
});
