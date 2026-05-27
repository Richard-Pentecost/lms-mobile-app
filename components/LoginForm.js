import { useFormik } from 'formik';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from 'react-native-paper';
import { Colours } from '../constants/colours';
import { loginValidator } from '../utils/formValidators';

const LoginForm = ({ loginUser }) => {
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: ({ email, password }) => {
      loginUser({ email, password });
    },
    validationSchema: loginValidator,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>
        Login to your account with your email and password
      </Text>
      <Text style={styles.label}>Email</Text>
      <TextInput
        testID="email"
        style={[
          styles.input,
          {
            borderColor:
              formik.touched.email && formik.errors.email
                ? Colours.red500
                : Colours.grey400,
          },
        ]}
        placeholder="Email address"
        value={formik.values.email}
        onChangeText={formik.handleChange('email')}
        onBlur={formik.handleBlur('email')}
        autoCapitalize="none"
      />
      <View style={styles.errorWrapper}>
        <View style={styles.errorAbsolute}>
          <Text style={styles.errorText}>
            {formik.touched.email && formik.errors.email}
          </Text>
        </View>
      </View>
      <Text style={[styles.label, { marginTop: 24 }]}>Password</Text>
      <TextInput
        testID="password"
        style={[
          styles.input,
          {
            borderColor:
              formik.touched.password && formik.errors.password
                ? Colours.red500
                : Colours.grey400,
          },
        ]}
        placeholder="Password"
        secureTextEntry
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
      />
      <View style={styles.errorWrapper}>
        <View style={styles.errorAbsolute}>
          <Text style={styles.errorText}>
            {formik.touched.password && formik.errors.password}
          </Text>
        </View>
      </View>
      <Button
        testID="submit"
        mode="contained"
        buttonColor={Colours.green700}
        style={styles.button}
        contentStyle={styles.buttonContent}
        onPress={formik.handleSubmit}
      >
        Submit
      </Button>
    </View>
  );
};

export default LoginForm;

const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
  title: {
    marginTop: 32,
    color: Colours.grey900,
    fontWeight: 'bold',
    fontSize: 36,
  },
  subtitle: {
    color: Colours.grey500,
    marginTop: 4,
  },
  label: {
    fontSize: 14,
    marginTop: 32,
  },
  input: {
    marginTop: 4,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 6,
    fontSize: 14,
  },
  errorWrapper: {
    height: 5,
  },
  errorAbsolute: {
    position: 'absolute',
    top: 0,
    zIndex: 1,
  },
  errorText: {
    color: Colours.red500,
    fontSize: 14,
    marginTop: 4,
  },
  button: {
    marginTop: 24,
    borderRadius: 6,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
