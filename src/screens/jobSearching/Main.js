import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import DrawerScreen from './Drawer';
import CustomDrawer from './CustomDrawer';

const Drawer=createDrawerNavigator();

const Main = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />}>
        <Drawer.Screen name="Drawer" component={DrawerScreen} options={{title:"Find my Job"}}/>
    </Drawer.Navigator>
  )
}

export default Main

const styles = StyleSheet.create({})
