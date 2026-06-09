import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { moderateScale, verticalScale } from 'react-native-size-matters'
import {Ionicons} from '@expo/vector-icons';

const CustomHeader = ({title, onBackPress}) => {
  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={()=>{
            onBackPress();
        }}>
            <Ionicons name="arrow-back-outline" size={24} color="black" />
        </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  )
}

export default CustomHeader

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: verticalScale(45),
        flexDirection: 'row',
        paddingLeft: moderateScale(15),
        alignItems: 'center',
    },
    title: {
        fontSize: moderateScale(14),
        fontWeight: '400',
        marginLeft: moderateScale(10),
    }

})