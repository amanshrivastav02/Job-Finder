import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {MaterialIcons} from '@expo/vector-icons';
import { moderateScale, scale, verticalScale, moderateVerticalScale } from 'react-native-size-matters'; 
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Splash = () => {
    const navigation= useNavigation();
    React.useEffect(() => {
        const timer = setTimeout(async () => {
          try {
            const storedCompany = await AsyncStorage.getItem('companyUser');
            if (storedCompany) {
              const company = JSON.parse(storedCompany);

              if (!company?.email) {
                await AsyncStorage.removeItem('companyUser');
                navigation.replace('SelectUser');
                return;
              }

              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: 'JobPostingNavigator',
                    params: {
                      screen: 'DashboardForCompany',
                      params: { company },
                    },
                  },
                ],
              });
            } else {
              navigation.replace('SelectUser');
            }
          } catch (error) {
            await AsyncStorage.removeItem('companyUser');
            navigation.replace('SelectUser');
          }
        }, 3000); // 3000 milliseconds = 3 seconds
        return () => clearTimeout(timer);
    }, [navigation]);
  return (
    <View style={styles.container}>
        <MaterialIcons style={styles.icon} name="workspace-premium" size={scale(100)} color="black" />
      <Text style={styles.text}>Find My Job</Text>
      <Text style={styles.txt}>Post & Find Jobs in One Tap</Text>
    </View>
  )
}

export default Splash

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    icon: {
        width:scale(100),
        height:scale(100),
        
    },
    text: {
        fontSize: moderateScale(35),
        fontWeight: '600',
        marginTop: moderateVerticalScale(10),
        
    },
    txt: {
        fontSize: moderateScale(16),
        fontStyle: 'italic',
        position: 'absolute',
        bottom: moderateVerticalScale(80),
        textDecorationLine: 'underline',
        
    },
})