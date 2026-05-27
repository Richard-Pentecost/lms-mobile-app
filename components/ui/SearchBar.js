import { Feather, Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Button,
  Keyboard,
  LayoutAnimation,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { Colours } from '../../constants/colours';

const SearchBar = ({ searchValue, setSearchValue }) => {
  const [clicked, setClicked] = useState(false);

  const cancelSearch = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Keyboard.dismiss();
    setClicked(false);
    clearSearch();
  };

  const selectSearchBar = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setClicked(true);
  };

  const onTextChange = (text) => {
    setSearchValue(text);
  };

  const clearSearch = () => {
    setSearchValue('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Feather
          testID="search-icon"
          name="search"
          size={20}
          color={Colours.grey500}
          style={styles.searchIcon}
        />
        <TextInput
          testID="search-bar"
          style={styles.input}
          placeholder="Search by farm name..."
          returnKeyType="search"
          onChangeText={onTextChange}
          value={searchValue}
          onFocus={selectSearchBar}
        />
        {clicked && searchValue.length > 0 && (
          <Pressable
            onPress={clearSearch}
            style={({ pressed }) => pressed && styles.pressed}
            testID="clear-button"
          >
            <Ionicons name="close-circle" size={20} color={Colours.grey500} />
          </Pressable>
        )}
      </View>
      {clicked && (
        <View style={styles.cancelWrapper}>
          <Button title="Cancel" onPress={cancelSearch} />
        </View>
      )}
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flexDirection: 'row',
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 18,
  },
  cancelWrapper: {
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.25,
  },
});
