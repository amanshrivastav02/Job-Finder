import { StyleSheet, Text, View } from "react-native";
import React from "react";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import CustomTextInput from "../../common/CustomTextInput";
import CustomSolidBtn from "../../common/CustomSolidBtn";
import CustomBorderBtn from "../../common/CustomBorderBtn";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from "../../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const LoginForCompany = () => {
  const navigation = useNavigation();
  const [email, setEmail] = React.useState("");
  const [badEmail, setBadEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [badPassword, setBadPassword] = React.useState("");

  const validate = () => {
    let validEmail = true;
    let validPassword = true;

    if (email === "") {
      setBadEmail("Email is required");
      validEmail = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setBadEmail("Email is invalid");
      validEmail = false;
    } else {
      setBadEmail("");
    }

    if (password === "") {
      setBadPassword("Password is required");
      validPassword = false;
    } else if (password.length < 6) {
      setBadPassword("Password must be at least 6 characters");
      validPassword = false;
    } else {
      setBadPassword("");
    }

    return validEmail && validPassword;
  };

  const loginCompany = async () => {
    try {
      const companiesRef = collection(db, "companies");
      const q = query(
        companiesRef,
        where("email", "==", email),
        where("password", "==", password)
      );

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const companyData = querySnapshot.docs[0].data();
        await AsyncStorage.setItem("companyUser", JSON.stringify(companyData));
        navigation.navigate("DashboardForCompany", { company: companyData });
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error("Error logging in company:", error);
      alert("Something went wrong during login");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login</Text>
      <CustomTextInput
        title={"Email"}
        placeholder={"xyz@gmail.com"}
        value={email}
        onChangeText={(txt) => setEmail(txt)}
      />
      {badEmail !== "" && <Text style={styles.errorText}>{badEmail}</Text>}
      <CustomTextInput
        title={"Password"}
        placeholder={"abc12345678"}
        value={password}
        secureTextEntry={true}
        onChangeText={(txt) => setPassword(txt)}
      />
      {badPassword !== "" && <Text style={styles.errorText}>{badPassword}</Text>}
      <Text style={styles.forgotPassword}>Forgot Password?</Text>
      <CustomSolidBtn
        title={"Login"}
        onClick={() => {
          if (validate()) {
            loginCompany();
          }
        }}
      />
      <CustomBorderBtn
        onClick={() => navigation.navigate("SignUpForCompany")}
        title={"Create an Account"}
      />
    </View>
  );
};

export default LoginForCompany;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: moderateScale(20),
    alignSelf: "center",
    fontWeight: "600",
    marginTop: moderateVerticalScale(50),
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: moderateVerticalScale(10),
    color: "#007AFF",
    marginRight: moderateScale(30),
    fontWeight: "500",
  },
  errorText: {
    color: "red",
    marginTop: moderateVerticalScale(5),
    marginLeft: moderateScale(30),
    alignSelf: "flex-start",
  },
});
