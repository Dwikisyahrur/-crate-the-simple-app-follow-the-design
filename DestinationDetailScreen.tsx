import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

type Props = {
  navigation: any;
};

const DestinationDetailScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Destination Detail</Text>
      <Button title="Book Ticket" onPress={() => navigation.navigate('TicketBooking')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 16 },
});

export default DestinationDetailScreen;
