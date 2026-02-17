import { StyleSheet } from 'react-native';

type Test = typeof StyleSheet;

const styles = StyleSheet.create({
  test: {
    color: 'red',
  },
});

export default styles;
