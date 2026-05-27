import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import ToastManager, { Toast } from 'toastify-react-native';
import { persistor } from '../app/store';
import FarmList from '../components/Farms/FarmList';
import ActionQueue from '../components/ui/ActionQueue';
import FilterSortPanel from '../components/ui/FilterSortPanel';
import InternetConnectionBanner from '../components/ui/InternetConnectionBanner';
import SearchBar from '../components/ui/SearchBar';
import { Colours } from '../constants/colours';
import { clearSelectedFarm } from '../features/farms/farmsSlice';
import { fetchActiveFarms } from '../features/farms/farmsThunk';

const HomeScreen = () => {
  const { farms } = useSelector((state) => state.farmsState);
  const { regions } = useSelector((state) => state.regionsState);
  const [filteredFarms, setFilteredFarms] = useState(farms);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    setFilteredFarms(farms);
  }, [farms]);

  useEffect(() => {
    searchFilterFunction();
  }, [search, region]);

  useFocusEffect(
    useCallback(() => {
      dispatch(clearSelectedFarm());
    }, [dispatch, clearSelectedFarm])
  );

  const showToast = () => {
    Toast.success('On the home screen');
  };

  useEffect(() => {
    showToast();
  }, []);

  const getFarmsHandler = () => {
    dispatch(fetchActiveFarms());
  };

  const clearFarmsHandler = () => {
    persistor.purge();
  };

  const searchFilterFunction = () => {
    if (search || region) {
      const filterFarms = farms
        .filter((farm) =>
          farm.farmName.toUpperCase().includes(search.toUpperCase())
        )
        .filter((farm) => (region ? farm.region?.regionName === region : farm));
      setFilteredFarms(filterFarms);
    } else {
      setFilteredFarms(farms);
    }
  };

  return (
    <View style={styles.container}>
      <InternetConnectionBanner />
      <ToastManager position={0} />
      <SearchBar searchValue={search} setSearchValue={setSearch} />
      {regions && (
        <FilterSortPanel
          regions={regions}
          region={region}
          setRegion={setRegion}
        />
      )}
      {farms && <FarmList farms={filteredFarms} />}
      <View style={styles.queueContainer}>
        <ActionQueue />
      </View>
      <View style={styles.buttonRow}>
        <Button
          mode="contained"
          buttonColor={Colours.green500}
          style={styles.button}
          onPress={getFarmsHandler}
        >
          Get Farms
        </Button>
        <Button
          mode="contained"
          buttonColor={Colours.red500}
          style={styles.button}
          onPress={clearFarmsHandler}
        >
          Remove Farms State
        </Button>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 25,
  },
  queueContainer: {
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    marginHorizontal: 10,
  },
});
