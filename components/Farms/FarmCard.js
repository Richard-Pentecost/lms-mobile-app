import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';
import FarmCardDetail from './FarmCardDetail';

const FarmCard = ({
  farmName,
  postcode,
  contactName,
  contactNumber,
  onPress,
}) => (
  <View style={styles.card}>
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
      testID="button"
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.farmName}>{farmName}</Text>
        </View>
        <View style={styles.details}>
          <FarmCardDetail icon="address-card-o" iconLibrary="FontAwesome">
            {postcode}
          </FarmCardDetail>
          <FarmCardDetail icon="user" iconLibrary="Feather">
            {contactName}
          </FarmCardDetail>
          <FarmCardDetail icon="phone-square" iconLibrary="FontAwesome">
            {contactNumber}
          </FarmCardDetail>
        </View>
      </View>
    </Pressable>
  </View>
);

export default FarmCard;

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: 'white',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  button: {
    height: 120,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    flex: 1,
    padding: 10,
  },
  header: {
    paddingBottom: 5,
    borderBottomColor: Colours.grey500,
    borderBottomWidth: 1,
  },
  farmName: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  details: {
    paddingTop: 10,
  },
});
