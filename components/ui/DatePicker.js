import DateTimePicker from '@react-native-community/datetimepicker';
import { StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';

const DatePicker = ({ date, errors, formik }) => {
  const handleChange = (_, selectedDate) => {
    formik.setFieldValue('date', selectedDate);
  };

  return (
    <>
      <Text style={styles.label}>Date</Text>
      <View
        style={[styles.container, { borderColor: errors ? Colours.red500 : Colours.grey400 }]}
        testID="datePicker-container"
      >
        <View style={styles.pickerWrapper}>
          <DateTimePicker
            testID="datePicker"
            value={date}
            mode="date"
            display="default"
            onChange={handleChange}
            style={styles.datepicker}
          />
        </View>
      </View>
      {errors && (
        <View testID="error-container">
          <Text style={styles.error}>{errors}</Text>
        </View>
      )}
    </>
  );
};

export default DatePicker;

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    marginTop: 4,
  },
  container: {
    marginTop: 4,
    backgroundColor: Colours.white100,
    borderWidth: 1,
    borderRadius: 8,
  },
  pickerWrapper: {
    width: 110,
    borderRadius: 8,
  },
  datepicker: {
    borderRadius: 6,
  },
  error: {
    color: Colours.red500,
    fontSize: 14,
    marginTop: 4,
  },
});
