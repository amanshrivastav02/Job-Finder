import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import {MaterialIcons} from '@expo/vector-icons';
import { scale } from "react-native-size-matters";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

const SelectUser = () => {
    const navigation= useNavigation();
  return (
    <View style={styles.container}>
      <MaterialIcons
        style={styles.icon}
        name="workspace-premium"
        size={scale(100)}
        color="black"
      />

      <Text style={styles.title}>What type of user are you?</Text>
      <TouchableOpacity style={styles.wantToHire} onPress={()=>navigation.navigate('JobPostingNavigator')}>
        <Text style={styles.buttonText}>I want to hire</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.wantToWork} onPress={()=>navigation.navigate('JobSearchingNavigator')}>
        <Text style={styles.buttonText2}>I want to work</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SelectUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "600",
  },
  wantToHire: {
    width: "90%",
    height: moderateVerticalScale(45),
    backgroundColor: "#007AFF",
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    justifyContent: "center",
    alignItems: "center",
  },
  wantToWork: {
    width: "90%",
    height: moderateVerticalScale(45),
    borderColor: "#007AFF",
    borderWidth: 1,
    marginTop: moderateVerticalScale(20),
    borderRadius: moderateScale(10),
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  buttonText2: {
    color: "#007AFF",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
});
