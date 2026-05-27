import { Octicons } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';
import { Colours } from '../../constants/colours';

const ConnectivityDot = ({ connected }) => {
  return (
    <>
      <Octicons
        name={connected ? 'dot-fill' : 'dot'}
        color={connected ? Colours.green700 : Colours.red500}
        size={16}
      />
      <Text style={styles.text}>{connected ? 'Online' : 'Offline'}</Text>
    </>
  );
};

export default ConnectivityDot;

const styles = StyleSheet.create({
  text: {
    marginLeft: 5,
  },
});
