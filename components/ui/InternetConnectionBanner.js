import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

const InternetConnectionBanner = () => {
  const isOnline = useSelector((state) => state.network.isConnected);

  return (
    <View
      style={[
        styles.container,
        isOnline ? styles.online : styles.offline,
      ]}
    >
      <Text style={styles.text}>
        The application is {isOnline ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
};

export default InternetConnectionBanner;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flexDirection: 'row',
    width: '100%',
    borderWidth: 1,
    borderRadius: 8,
  },
  online: {
    borderColor: '#68d391',
    backgroundColor: '#c6f6d5',
  },
  offline: {
    borderColor: '#fc8181',
    backgroundColor: '#fed7d7',
  },
  text: {
    padding: 10,
    fontWeight: 'bold',
  },
});
