import { FontAwesome, Feather, Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';

const iconSets = { FontAwesome, Feather, Ionicons };

const ListItem = ({
  icon,
  label,
  iconLibrary,
  bottomBorder = true,
  children,
}) => {
  const IconComponent = iconSets[iconLibrary] || FontAwesome;
  return (
    <View
      style={[styles.container, bottomBorder && styles.border]}
      testID={`${label}-container`}
    >
      <View style={styles.left}>
        <View style={styles.iconWrapper}>
          <IconComponent
            testID="icon"
            name={icon}
            size={20}
            color={Colours.grey100}
          />
        </View>
        <View>
          <Text style={styles.label}>{label}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.value}>{children}</Text>
      </View>
    </View>
  );
};

export default ListItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  border: {
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    marginRight: 15,
  },
  label: {
    fontSize: 16,
  },
  right: {
    flex: 1,
  },
  value: {
    textAlign: 'right',
    fontSize: 16,
  },
});
