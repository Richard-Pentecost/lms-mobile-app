import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Colours } from '../../constants/colours';

const InputField = ({
  label,
  keyboardType,
  value,
  field,
  errors,
  touched,
  formik,
  noOfLines,
}) => {
  const [focused, setFocused] = useState(false);

  const borderColor = focused
    ? Colours.blue400
    : touched && errors
      ? Colours.red500
      : Colours.grey400;

  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        testID={`${field}-input`}
        style={[styles.input, { borderColor }, noOfLines && styles.multiline]}
        placeholder={label}
        autoCapitalize="none"
        keyboardType={keyboardType}
        value={value}
        onChangeText={formik.handleChange(field)}
        onBlur={() => {
          setFocused(false);
          const handler = formik.handleBlur(field);
          if (typeof handler === 'function') handler();
        }}
        onFocus={() => setFocused(true)}
        multiline={!!noOfLines}
        numberOfLines={noOfLines}
        textAlignVertical="top"
      />
      {touched && errors && (
        <View testID="error-container">
          <Text style={styles.error}>{errors}</Text>
        </View>
      )}
    </>
  );
};

export default InputField;

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    marginTop: 16,
  },
  input: {
    marginTop: 4,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 6,
    fontSize: 14,
  },
  multiline: {
    textAlignVertical: 'top',
  },
  error: {
    color: Colours.red500,
    fontSize: 14,
    marginTop: 4,
  },
});
