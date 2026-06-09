import { StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";
import React from "react";
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from "react-native-size-matters";
import {MaterialIcons} from '@expo/vector-icons';

const CustomDropDown = ({
  title,
  placeholder,
  value,
  bad,
  onClick, 
}) => {
  return (
    <TouchableOpacity style={styles.inputContainer}
    onPress={()=>{
        onClick()
    }}>
      <Text style={styles.title}>{title}</Text>
      <Text style={value ? styles.selectedValue : styles.placeholderText}>{value || placeholder}</Text>
      <MaterialIcons name="arrow-drop-down" size={24} color="black" />
    </TouchableOpacity>
  );
};

export default CustomDropDown;

const styles = StyleSheet.create({
  inputContainer: {
    width: "90%",
    height: verticalScale(45),
    borderWidth: 0.4,
    alignSelf: "center",
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    justifyContent: "center",
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(15),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    alignSelf: "flex-start",
    marginLeft: moderateScale(10),
    top: -moderateVerticalScale(8),
    position: "absolute",
    backgroundColor: "#fff",
    paddingLeft: moderateScale(10),
    paddingRight: moderateScale(10),
    fontWeight: "bold",
  },
  placeholderText: {
    color: "#9e9e9e",
    flex: 1,
  },
  selectedValue: {
    color: "#000",
    flex: 1,
  },
});
