import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
} from "react-native-size-matters";

const CustomTextInput = ({
  title,
  placeholder,
  value,
  onChangeText,
  bad,
  keyboardType,
}) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.title}>{title}</Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={(txt) => onChangeText(txt)}
        style={bad ? styles.errorInput : styles.normalInput}
        keyboardType={keyboardType ? keyboardType : "default"}
      />
    </View>
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  inputContainer: {
    width: "90%",
    height: verticalScale(35),
    borderWidth: 0.4,
    alignSelf: "center",
    borderRadius: moderateScale(10),
    marginTop: moderateVerticalScale(20),
    justifyContent: "center",
    paddingLeft: moderateScale(5),
    paddingRight: moderateScale(5),
  },
  normalInput: {
    height: verticalScale(40),
    width: "90%",
    fontSize: moderateScale(14),
    color: "#000",
  },
  errorInput: {
    height: verticalScale(40),
    width: "100%",
    fontSize: moderateScale(14),
    color: "#000",
    borderColor: "red",
    borderWidth: 1,
    borderRadius: moderateScale(8),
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
});
