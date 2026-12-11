import React from 'react';
import { View, Text, StyleSheet, Image} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

export default function SplashScreen2(){
    return(
       <SafeAreaView style={styles.container}>
         <View>
            <Image style={styles.image} source={require('../assets/splash2.webp')} />
            <Text style = {styles.textHeading}>Fleet Assist</Text>
            <Text style = {styles.textSubHeading}>
                Moving from one screen to another is performed by using the navigation prop, which passes down our screen components. It is similar to write the below code for a web browser:
            </Text>
        </View>
       </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

    image:{

    },
    textHeading:{
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2f22e6',
    },
    textSubHeading:{
        fontSize: 12,
        fontWeight: '300',
    }
})