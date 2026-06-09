import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters'


const CustomBorderBtn = ({title, onClick}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={()=>onClick()}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  )
}

export default CustomBorderBtn

const styles = StyleSheet.create({
  button: {
     width: "90%",
        height: moderateVerticalScale(45),
        borderColor: "black",
        borderWidth: 2,
        marginTop: moderateVerticalScale(20),
        borderRadius: moderateScale(10),
        justifyContent: "center",
        alignItems: "center",
  },
  buttonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: '600',
  },
 })