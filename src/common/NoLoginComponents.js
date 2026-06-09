import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale } from 'react-native-size-matters'
import CustomSolidBtn from './CustomSolidBtn'

const NoLoginComponents = ({heading, desc}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headings}>{heading ? heading : ""}</Text>
      <Text style={styles.desc}>{desc}</Text>
      <CustomSolidBtn title={"Login"} onClick={() => {}} style={styles.btn}/>
        <View style={styles.signupView}>
          <Text style={styles.signupText}>{"Don't have an account?"}</Text>
          <Text style={styles.signupLink}>{"Sign up"}</Text>
        </View>
    </View>
    
  )
}

export default NoLoginComponents

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    headings: {
        fontSize: moderateScale(25),
        width: "90%",
        fontWeight: "700",  
        color: "#333",
        alignSelf: "center",
        marginTop: moderateScale(100),
        textAlign: "center",
    },
    desc: {
        fontSize: moderateScale(16),
        width: "90%",
        color: "#666",
        alignSelf: "center",
        marginTop: moderateScale(20),
        textAlign: "center",
        
    },
    signupView: {
        flexDirection: "row",
        width: "90%",
        alignSelf: "center",
        marginTop: moderateScale(15),
        alignSelf: "center",
        justifyContent: "center",
    },
    signupText: {
        color: "#666",
        fontWeight: "500",
        fontSize: moderateScale(16),
    },
    signupLink: {
        color: "#007AFF",
        fontWeight: "700",
        fontSize: moderateScale(16),
        fontWeight: "bold",
        marginLeft: moderateScale(10),
    },
    btn: {
        marginTop: moderateScale(30),
        alignSelf: "center",
        width: "90%",
    }
})