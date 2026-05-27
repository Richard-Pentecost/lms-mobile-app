import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { Menu } from 'react-native-paper';
import { Colours } from '../../constants/colours';

const FilterSortPanel = ({ regions, region, setRegion }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <Pressable
            style={styles.filter}
            onPress={() => !region && setMenuVisible(true)}
          >
            <View style={styles.filterRow}>
              <Text style={styles.filterText}>
                {region ? `Filtering by ${region} region` : 'Filter'}
              </Text>
              {!region && (
                <FontAwesome
                  testID="caret-down-icon"
                  name="caret-down"
                  size={16}
                  color={Colours.grey900}
                  style={styles.caretIcon}
                />
              )}
            </View>
          </Pressable>
        }
      >
        <View style={styles.menuHeader}>
          <Text style={styles.menuTitle}>Select region</Text>
        </View>
        {regions.map((r) => (
          <Menu.Item
            testID="dropdown-option"
            key={r.regionName}
            title={r.regionName}
            onPress={() => {
              setRegion(r.regionName);
              setMenuVisible(false);
            }}
          />
        ))}
      </Menu>
      {region && (
        <View style={styles.clearWrapper}>
          <Button title="Clear filter" onPress={() => setRegion('')} />
        </View>
      )}
    </View>
  );
};

export default FilterSortPanel;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filter: {
    paddingVertical: 5,
    paddingRight: 10,
  },
  filterRow: {
    flexDirection: 'row',
  },
  filterText: {
    fontWeight: 'bold',
    fontSize: 18,
    marginVertical: 4,
  },
  caretIcon: {
    marginLeft: 5,
    marginTop: 6,
  },
  clearWrapper: {
    justifyContent: 'center',
  },
  menuHeader: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  menuTitle: {
    color: Colours.grey900,
    fontWeight: 'bold',
    fontSize: 20,
  },
});
