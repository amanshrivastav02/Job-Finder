import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Main from '../screens/jobSearching/Main';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchJob from '../screens/jobSearching/SearchJob';


const Stack=createNativeStackNavigator();
const JobSearchingNavigator = () => {

  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={Main} options={{ headerShown: false }} />
      <Stack.Screen name="SearchJob" component={SearchJob} options={{ headerShown: true }} />
    </Stack.Navigator>
  )
}

export default JobSearchingNavigator

const styles = StyleSheet.create({})