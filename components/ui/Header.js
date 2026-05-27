import { StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';

const Header = ({ children }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{children}</Text>
  </View>
);

export default Header;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 25,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colours.grey400,
  },
  text: {
    color: Colours.grey900,
    fontWeight: 'bold',
    fontSize: 28,
  },
});
