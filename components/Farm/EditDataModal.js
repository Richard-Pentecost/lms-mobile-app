import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Modal from 'react-native-modal';
import { useDispatch, useSelector } from 'react-redux';
import { Colours } from '../../constants/colours';
import { clearErrors } from '../../features/data/dataSlice';
import { updateData } from '../../features/data/dataThunk';
import Header from '../ui/Header';
import DataForm from './DataForm';

const EditDataModal = ({
  products,
  farmId,
  data,
  previousData,
  showModal,
  closeModal,
}) => {
  const dispatch = useDispatch();
  const { addDataSuccess } = useSelector((state) => state.dataState);

  const updateDataHandler = (newData) => {
    const dataObj = { ...newData, farmFk: farmId };
    const dataId = data.uuid;

    dispatch(updateData({ data: dataObj, dataId, previousData }));
  };

  useEffect(() => {
    addDataSuccess && closeModal();

    return () => {
      dispatch(clearErrors());
    };
  }, [dispatch, addDataSuccess]);

  return (
    <Modal isVisible={showModal} useNativeDriver={true}>
      <View style={styles.container}>
        <Pressable
          style={styles.closeButton}
          onPress={closeModal}
        >
          <Ionicons name="close" size={17} color={Colours.grey900} />
        </Pressable>
        <Header>Edit Data</Header>
        <DataForm
          products={products}
          handleSubmit={updateDataHandler}
          data={data}
        />
      </View>
    </Modal>
  );
};

export default EditDataModal;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 25,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 20,
    height: 35,
    width: 35,
    borderRadius: 18,
    backgroundColor: Colours.grey400,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
