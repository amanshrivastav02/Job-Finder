import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import CustomHeader from "../../common/CustomHeader";
import {
  moderateScale,
  moderateVerticalScale,
} from "react-native-size-matters";
import CustomTextInput from "../../common/CustomTextInput";
import CustomSolidBtn from "../../common/CustomSolidBtn";
import { collection, query, where, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

const UpdateProfileForCompany = () => {
  const navigation = useNavigation();

  const [name, setName] = React.useState("");
  const [badName, setBadName] = React.useState();
  const [email, setEmail] = React.useState("");
  const [badEmail, setBadEmail] = React.useState();
  const [companyName, setCompanyName] = React.useState("");
  const [badCompanyName, setBadCompanyName] = React.useState();
  const [companyDescription, setCompanyDescription] = React.useState("");
  const [badCompanyDescription, setBadCompanyDescription] = React.useState();
  const [address, setAddress] = React.useState("");
  const [badAddress, setBadAddress] = React.useState("");
  const [contactNumber, setContactNumber] = React.useState("");
  const [badContactNumber, setBadContactNumber] = React.useState("");
  const [originalEmail, setOriginalEmail] = React.useState("");

  const validate = () => {
    let validName = true;
    let validEmail = true;
    let validCompanyName = true;
    let validCompanyDescription = true;
    let validAddress = true;
    let validContactNumber = true;

    if (name == "") {
      setBadName("Name is required");
      validName = false;
    } else if (name.length < 3) {
      setBadName("Name must be at least 3 characters");
      validName = false;
    } else {
      setBadName("");
      validName = true;
    }

    if (email == "") {
      setBadEmail("Email is required");
      validEmail = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setBadEmail("Email is invalid");
      validEmail = false;
    } else {
      setBadEmail("");
      validEmail = true;
    }
    if (companyName == "") {
      setBadCompanyName("Company name is required");
      validCompanyName = false;
    } else if (companyName.length < 3) {
      setBadCompanyName("Company name must be at least 3 characters");
      validCompanyName = false;
    } else {
      setBadCompanyName("");
      validCompanyName = true;
    }

    if (companyDescription == "") {
      setBadCompanyDescription("Company description is required");
      validCompanyDescription = false;
    } else if (companyDescription.length < 10) {
      setBadCompanyDescription("Company description must be at least 10 characters");
      validCompanyDescription = false;
    } else {
      setBadCompanyDescription("");
      validCompanyDescription = true;
    }

    if (address == "") {
      setBadAddress("Address is required");
      validAddress = false;
    } else if (address.length < 5) {
      setBadAddress("Address must be at least 5 characters");
      validAddress = false;
    } else {
      setBadAddress("");
      validAddress = true;
    }

    if (contactNumber == "") {
      setBadContactNumber("Contact number is required");
      validContactNumber = false;
    } else if (!/^\d{10}$/.test(contactNumber)) {
      setBadContactNumber("Contact number must be 10 digits");
      validContactNumber = false;
    } else {
      setBadContactNumber("");
      validContactNumber = true;
    }

    return (
      validName &&
      validEmail &&
      validCompanyName &&
      validCompanyDescription &&
      validAddress &&
      validContactNumber
    );
  };

  const getCompanyData = async () => {
    const storedCompany = await AsyncStorage.getItem("companyUser");
    if (!storedCompany) {
      return;
    }

    const company = JSON.parse(storedCompany);
    setName(company.name || "");
    setEmail(company.email || "");
    setCompanyName(company.companyName || "");
    setCompanyDescription(company.companyDescription || "");
    setAddress(company.address || "");
    setContactNumber(company.contactNumber || "");
    setOriginalEmail(company.email || "");
  };

  React.useEffect(() => {
    getCompanyData();
  }, []);

  const updateUser = async () => {
    try {
      const companiesRef = collection(db, "companies");
      const q = query(companiesRef, where("email", "==", originalEmail || email));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        alert("Company record not found.");
        return;
      }

      const docRef = querySnapshot.docs[0].ref;
      await updateDoc(docRef, {
        name,
        email,
        companyName,
        companyDescription,
        address,
        contactNumber,
      });

      await AsyncStorage.setItem(
        "companyUser",
        JSON.stringify({
          name,
          email,
          companyName,
          companyDescription,
          address,
          contactNumber,
        })
      );

      navigation.goBack();
    } catch (error) {
      console.error("Failed to update company:", error);
      alert("Failed to update company. Please try again.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contentContainer}>

      <CustomHeader
        title="Update"
        onBackPress={() => navigation.goBack()}
      />

      <CustomTextInput
        title={"Name"}
        placeholder={"Enter your name"}
        value={name}
        onChangeText={(txt) => setName(txt)}
        bad={badName!= ""? true : false}
      />
      {badName != "" && <Text style={styles.errorText}>{badName}</Text>}
      <CustomTextInput
        title={"Email"}
        placeholder={"Enter your email"}
        value={email}
        onChangeText={(txt) => setEmail(txt)}
      />
      {badEmail != "" && <Text style={styles.errorText}>{badEmail}</Text>}
      
      <CustomTextInput
        title={"Company Name"}
        placeholder={"Enter your company name"}
        value={companyName}
        onChangeText={(txt) => setCompanyName(txt)}
      />
      {badCompanyName != "" && <Text style={styles.errorText}>{badCompanyName}</Text>}
      <CustomTextInput
        title={"Company Description"}
        placeholder={"Describe your company"}
        value={companyDescription}
        onChangeText={(txt) => setCompanyDescription(txt)}
      />
      {badCompanyDescription != "" && <Text style={styles.errorText}>{badCompanyDescription}</Text>}
      <CustomTextInput
        title={"Address"}
        placeholder={"Enter your company address"}
        value={address}
        onChangeText={(txt) => setAddress(txt)}
      />
      {badAddress != "" && <Text style={styles.errorText}>{badAddress}</Text>}
      <CustomTextInput
        title={"Contact Number"}
        placeholder={"Enter your company contact number"}
        value={contactNumber}
        onChangeText={(txt) => setContactNumber(txt)}
      />
      {badContactNumber != "" && <Text style={styles.errorText}>{badContactNumber}</Text>}
      <CustomSolidBtn title={"Update"} onClick={() => {
        if (validate()) {
          updateUser();
        }
      }} />
    </ScrollView>
  );
};

export default UpdateProfileForCompany;

const styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: moderateScale(20),
    alignSelf: "center",
    fontWeight: "bold",
    marginTop: moderateVerticalScale(10),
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

