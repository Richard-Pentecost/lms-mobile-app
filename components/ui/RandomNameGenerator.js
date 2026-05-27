import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { getRandomUserEmail } from '../../features/randomNames/randomNamesSlice';
import { fetchRandomName } from '../../features/randomNames/randomNamesThunk';
import ActionQueue from './ActionQueue';

const RandomNameGenerator = () => {
  const dispatch = useDispatch();
  const DATA = useSelector(getRandomUserEmail);

  const buttonClickHandler = () => {
    dispatch(fetchRandomName());
  };

  const Item = ({ title }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{title}</Text>
    </View>
  );

  const renderItem = ({ item }) => <Item title={item.title} />;
  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        ketyExtractor={(item) => item.id}
      />
      <ActionQueue />
      <View>
        <Button mode="contained" onPress={buttonClickHandler} style={styles.button}>
          Generate Random User Data
        </Button>
      </View>
    </View>
  );
};

export default RandomNameGenerator;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 3,
    alignItems: 'center',
  },
  item: {
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#68d391',
  },
  itemText: {
    fontSize: 24,
  },
  button: {
    marginTop: 5,
  },
});
