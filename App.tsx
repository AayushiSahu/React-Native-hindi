import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useState} from 'react';
import FlatCards from './components/FlatCards';
import ElevatedCards from './components/ElevatedCards';
import FancyCards from './components/FancyCards';
import ActionCards from './components/ActionCards';
import ContactList from './components/ContactList';
import SplashScreen from './components/SplashScreen';


//Form Validation
import * as Yup from 'yup';
const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
    .min(8, 'Password must be at least 8 characters long')
    .max(20, 'Password must be at most 20 characters long')
    .required('Password is required'),
  passwordUppercase: Yup.string()
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
  .required('Password is required'),
  passwordNumber: Yup.string()
  .matches(/\d/, 'Password must contain at least one number')
  .required('Password is required'),
  passwordSpecialChar: Yup.string()
  .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character')
  .required('Password is required'),  
})


const App = () => {

  const [password,setPassword] = useState('');
  const [passwordError,setPasswordError] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);
  const [lowerCase,setLowerCase] = useState(true);
  const [upperCase,setUpperCase] = useState(false);
  const [number, useNumbers] = useState(false);
  const [symbols,useSymbols] = useState(false);

  const generatePasswordString = (passwordLength:number) => {}

  const createPassword = (characters: string,passwordLength:number) => {

  }
  const resetPasswordString = () => {

  }

  return (
    <SafeAreaView style={styles.container}>
      {/* <ScrollView> */}
      <SplashScreen />
      {/* <FlatCards />
        <ElevatedCards />
        <FancyCards />
        <FancyCards />
        <ContactList />
        <ActionCards /> */}
      {/* </ScrollView> */}
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
