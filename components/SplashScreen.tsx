import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image style={styles.image} source={require('../assets/logo.png')} />

        <Text style={styles.textHeading}>Fleet Assist</Text>
        <Text style={styles.subText}>
          Design impactful app launch screens with splash templates. Create
          branded loading states and smooth transitions to welcome users!
        </Text>
        {/* <Icon name="fingerprint" size={30} color="#2f22e6" accessible={true} /> */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
    marginBottom: 10,
  },
  textHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2f22e6',
    textAlign: 'center',
    marginTop: 10,
  },
  subText: {
    fontSize: 12,
    fontWeight: '300',
    color: '#2f22e6',
    textAlign: 'center',
    marginTop: 5,
    },
});
