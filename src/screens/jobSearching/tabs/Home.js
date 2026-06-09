import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Image, TextInput } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { moderateScale, verticalScale } from "react-native-size-matters";
import CustomSolidBtn from "../../../common/CustomSolidBtn";
import { useNavigation } from "@react-navigation/native";


const Home = () => {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.searchBox} onPress={() => navigation.navigate("SearchJob")}>
        <Feather
          name="search"
          size={24}
          color="black"
          style={styles.searchIcon}
        />
        <Text style={styles.placeholderText}>Search Job...</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>
        You are one step away from finding your dream job!
      </Text>

      <Text style={styles.subheading}>
        <Feather
          name="star"
          size={24}
          color="black"
          style={styles.subheadingIcon}
        />
        {"Get Jobs after creating account"}
      </Text>

      <Text style={styles.subheading}>
        <Feather
          name="star"
          size={24}
          color="black"
          style={styles.subheadingIcon}
        />
        {"Chat with Recruiters directly"}
      </Text>

      <View style={styles.btnContainer}>
        <TouchableOpacity style={styles.loginbtn}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.SignUpbtn}>
          <Text style={styles.loginText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.jobSearchCard}>
        <Image source={require("../../../../assets/searchAnimation.png")} style={styles.jobSearchImage} />
              <TextInput placeholder="Enter Job title..." style={styles.input}/>
              <TextInput placeholder="Enter Job title..." style={styles.input}/>

              <CustomSolidBtn title="Search Jobs" onPress={() => {}} style={styles.btn}/>

        
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchBox: {
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: moderateScale(25),
    paddingVertical: verticalScale(12),
    paddingHorizontal: moderateScale(20),
    margin: moderateScale(10),
  },
  searchIcon: {
    marginRight: moderateScale(10),
  },
  placeholderText: {
    color: "#888",
    fontSize: moderateScale(16),
  },
  heading: {
    fontSize: moderateScale(20),
    alignSelf: "center",
    width: "90%",
    fontWeight: "700",
    color: "#333",
    marginTop: moderateScale(5),
    paddingLeft: moderateScale(10),
  },
  subheading: {
    fontSize: moderateScale(16),
    alignSelf: "center",
    width: "90%",
    color: "#666",
    marginTop: moderateScale(5),
    paddingLeft: moderateScale(10),
  },
  subheadingIcon: {
    marginRight: moderateScale(5),
  },
  btnContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: moderateScale(20),
  },
  loginbtn: {
    backgroundColor: "#007bff",
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(50),
    width: "40%",
    alignItems: "center",
  },
  SignUpbtn: {
    backgroundColor: "#28a745",
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(50),
    width: "40%",
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "bold",
  },
  jobSearchCard: {
    width: "90%",
    paddingBottom: moderateScale(20),
    backgroundColor: "#f0f0f0",
    borderRadius: moderateScale(10),
    alignSelf: "center",
    marginTop: moderateScale(20),
    marginBottom: moderateScale(60),
  },
  jobSearchImage: {
    width: "50%",
    height: "50%",
    borderRadius: moderateScale(10),
    alignSelf: "center",
    paddingBottom: moderateScale(20),
  },
  input: {
    width: "90%",
    height: verticalScale(50),
    backgroundColor: "#f0f0f0",
    borderRadius: moderateScale(25),
    paddingHorizontal: moderateScale(20), 
    fontSize: moderateScale(16),
    color: "#333",
    alignSelf: "center",
    marginBottom: moderateScale(20),
  },
  btn: {
    width: "90%",
    alignSelf: "center",
  },
});
