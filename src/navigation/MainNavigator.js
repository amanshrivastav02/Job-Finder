import { StyleSheet, Text, View } from "react-native";
import React from "react";
import Splash from "../screens/onboarding/Splash";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer, StackActions } from "@react-navigation/native";
import SelectUser from "../screens/onboarding/SelectUser";
import JobPostingNavigator from "./JobPostingNavigator";
import JobSearchingNavigator from "./JobSearchingNavigator";
import AddJob from "../screens/jobposting/tabs/AddJob";
import EditJob from "../screens/jobposting/tabs/EditJob";
import DashboardForCompany from "../screens/jobposting/DashboardForCompany";
import Profile1 from "../screens/jobposting/tabs/Profile1";
import UpdateProfileForCompany from "../screens/jobposting/UpdateProfileForCompany";

const MainNavigator = () => {
  const STACK = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <STACK.Navigator>
        <STACK.Screen
          name="Splash"
          component={Splash}
          options={{ headerShown: false }}
        />
        <STACK.Screen
          name="DashboardForCompany"
          component={DashboardForCompany}
          options={{ headerShown: false }}
        />
         <STACK.Screen
        name="AddJob"
        component={AddJob}
        options={{ headerShown: false }}
      />

      <STACK.Screen
        name="Profile1"
        component={Profile1}
        options={{ headerShown: false }}
      />

      <STACK.Screen
        name="EditJob"
        component={EditJob}
        options={{ headerShown: false }}
      />

      <STACK.Screen
        name="UpdateProfileForCompany"
        component={UpdateProfileForCompany}
        options={{ headerShown: false }}
      />
        
        <STACK.Screen
          name="SelectUser"
          component={SelectUser}
          options={{ headerShown: false }}
        />
        <STACK.Screen
          name="JobPostingNavigator"
          component={JobPostingNavigator}
          options={{ headerShown: false }}
        />
       
        <STACK.Screen
          name="JobSearchingNavigator"
          component={JobSearchingNavigator}
          options={{ headerShown: false }}
        />
      </STACK.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;

const styles = StyleSheet.create({});
