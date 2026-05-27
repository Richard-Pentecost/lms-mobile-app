import { FontAwesome, Feather, Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';

const iconSets = { FontAwesome, Feather, Ionicons };

const FarmCardDetail = ({ children, icon, iconLibrary }) => {
  const IconComponent = iconSets[iconLibrary] || FontAwesome;
  return (
    <View style={styles.row}>
      <View style={styles.iconContainer}>
        <IconComponent
          name={icon}
          size={16}
          color={Colours.grey100}
          testID="icon"
        />
      </View>
      <View>
        <Text>{children}</Text>
      </View>
    </View>
  );
};

export default FarmCardDetail;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingBottom: 5,
  },
  iconContainer: {
    width: '15%',
  },
});
