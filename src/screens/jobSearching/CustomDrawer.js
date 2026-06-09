import { StyleSheet, Text, View, TouchableOpacity , FlatList} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { EvilIcons } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';

import {
  MaterialIcons,
  Ionicons,
  
} from "@expo/vector-icons";

const CustomDrawer = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.iconContainer}>
          <EvilIcons name="user" style={styles.icon} />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.heading}>Build Your Profile</Text>
          <Text style={styles.description}>Job Opportunities waiting for you at FindMyJob</Text>
        </View>
      </View>
      <View style={styles.btnContainer}>
        <TouchableOpacity style={styles.loginbtn}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.SignUpbtn}>
          <Text style={styles.loginText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.seperator}></View>

      <FlatList contentContainerStyle={{ marginTop: moderateScale(20) }}
        data={[
          {title: "Rate us", icon: <MaterialIcons name="keyboard-arrow-right" size={24} color="black" />},
          {title: "Theme", icon: <Ionicons name="invert-mode" size={24} color="black" />}
        ]}
        renderItem={({item, index})=>{
          return(
            <TouchableOpacity style={styles.listItem}>
              <Text style={styles.listItemText}>{item.title}</Text>
              {item.icon}
            </TouchableOpacity>
          )
        }}
      />
    </SafeAreaView>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', 
  },
  profileSection: {
    flexDirection: 'row',         
    alignItems: 'center',          
    paddingHorizontal: moderateScale(5),
    marginTop: moderateScale(5),
    width: '100%', 
  },
  iconContainer: {
    width: moderateScale(60),      
    height: moderateScale(60),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(5), 
  },
  icon: {
    fontSize: moderateScale(75),
    color: "#007bff",
    textAlign: 'center',
  },
  textContainer: {
    flex: 1, 
    justifyContent: 'center',
  },
  heading: {
    fontSize: moderateScale(18), 
    fontWeight: 'bold',
    color: '#333',
    marginBottom: moderateScale(2), 
  },
  description: {
    fontSize: moderateScale(13),
    color: '#666', 
  },
  btnContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: moderateScale(20),
  },
  loginbtn: {
    backgroundColor: '#007bff',
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(50),
    width: '40%',
    alignItems: 'center',
  },
  SignUpbtn: {
    backgroundColor: '#28a745',
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(50),
    width: '40%',
    alignItems: 'center',
  },
  loginText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontWeight: 'bold',
  },
  seperator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: moderateScale(20),
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(15),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  listItemText: {
    fontSize: moderateScale(16),
    color: '#333',
  },
});
