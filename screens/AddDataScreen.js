import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DataForm from '../components/Farm/DataForm';
import Header from '../components/ui/Header';
import { clearErrors } from '../features/data/dataSlice';
import { addData } from '../features/data/dataThunk';
import { getFarmsState } from '../features/farms/farmsSlice';

const AddDataScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { addDataSuccess } = useSelector((state) => state.dataState);
  const { selectedFarm: farm } = useSelector(getFarmsState);

  const addDataHandler = (newData) => {
    const { uuid, data } = farm;
    const dataObj = { ...newData, farmFk: uuid };

    const previousData = data
      .filter((d) => d.product === newData.product)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    dispatch(addData({ data: dataObj, previousData }));
  };

  useEffect(() => {
    addDataSuccess && navigation.navigate('Data');

    return () => {
      dispatch(clearErrors());
    };
  }, [dispatch, addDataSuccess, navigation]);

  return (
    <View style={styles.container}>
      <Header>Add Data</Header>
      <DataForm products={farm.products} handleSubmit={addDataHandler} />
    </View>
  );
};

export default AddDataScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 25,
  },
});
