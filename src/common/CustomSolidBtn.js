import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters'


const CustomSolidBtn = ({title, onClick, style}) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={() => onClick?.()}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  )
}

export default CustomSolidBtn

const styles = StyleSheet.create({
  button: {
     width: "90%",
        height: moderateVerticalScale(45),
        backgroundColor: "black",
        marginTop: moderateVerticalScale(20),
        borderRadius: moderateScale(10),
        justifyContent: "center",
        alignItems: "center",
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
 })