import { StyleSheet, View } from 'react-native';
import Header from '../components/ui/Header';
import InternetConnectionBanner from '../components/ui/InternetConnectionBanner';
import RandomNameGenerator from '../components/ui/RandomNameGenerator';

const RandomNameGeneratorScreen = () => {
  return (
    <View style={styles.container}>
      <Header>Random Name Generator</Header>
      <View style={styles.content}>
        <InternetConnectionBanner />
        <RandomNameGenerator />
      </View>
    </View>
  );
};

export default RandomNameGeneratorScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 25,
  },
  content: {
    paddingHorizontal: 25,
  },
});
