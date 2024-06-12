import { Octicons } from '@expo/vector-icons';
import { Text } from 'react-native-magnus';
import { Colours } from '../../constants/colours';

const ConnectivityDot = ({ connected }) => {
  return (
    <>
      <Octicons
        name={connected ? 'dot-fill' : 'dot'}
        color={connected ? Colours.green700 : Colours.red500}
        size={16}
      />
      <Text ml={5}>{connected ? 'Online' : 'Offline'}</Text>
    </>
  );
};

export default ConnectivityDot;
