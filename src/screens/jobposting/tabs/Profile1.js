import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import React from "react";
import {
  MaterialCommunityIcons,
  Ionicons,
  AntDesign,
} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import ProfileOptionItem from "../../../common/ProfileOptionItem";
import { db } from "../../../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";


const Profile1 = ({ onJobsClick }) => {
  const isFocused = useIsFocused();
  const [name, setName] = React.useState("");
  const [jobs, setJobs] = React.useState("");
  const navigation = useNavigation();

  const getData = async () => {
    const storedCompany = await AsyncStorage.getItem("companyUser");
    if (storedCompany) {
      const company = JSON.parse(storedCompany);
      setName(company.name);
      setJobs(company.jobs);
    }
  };

  const handleContactUs = () => {
  };

  const handleTermsOfService = () => {
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("companyUser");
      await AsyncStorage.removeItem("companyJobs");
      navigation.reset({
        index: 0,
        routes: [{ name: "Splash" }],
      });
    } catch (e) {
      console.error("Logout failed:", e);
      navigation.navigate("Splash");
    }
  };

  React.useEffect(() => {
    getData();
  }, [isFocused]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.myJobsText}>My Profile</Text>
      <TouchableOpacity style={styles.editProfileButton}>
        <MaterialCommunityIcons
          name="account-circle"
          style={styles.profileImage}
        />
        <Text style={styles.editProfileButtonText}>Edit Profile</Text>
      </TouchableOpacity>
      <Text style={styles.userNameText}>{name}</Text>
      <Text style={styles.changeProfilePictureText}>
        Change Profile Picture
      </Text>
      <Text
        style={styles.changeProfilePictureText}
        onPress={() => navigation.navigate("UpdateProfileForCompany")}
      >
        Update Profile
      </Text>

      <ProfileOptionItem
        icon={
          <MaterialCommunityIcons name="bag-checked" size={24} color="black" />
        }
        title={"My Jobs"}
        onClick={onJobsClick}
      />
      <ProfileOptionItem
        icon={
          <MaterialCommunityIcons
            name="card-account-phone"
            size={24}
            color="black"
          />
        }
        title={"Contact us"}
        onClick={handleContactUs}
      />
      <ProfileOptionItem
        icon={<Ionicons name="invert-mode" size={24} color="black" />}
        title={"App Themes"}
      />
      <ProfileOptionItem
        title="Terms of Service"
        icon={
          <MaterialCommunityIcons
            name="file-document"
            size={24}
            color="black"
          />
        }
        onClick={handleTermsOfService}
      />

      <ProfileOptionItem
        icon={<AntDesign name="logout" size={24} color="black" />}
        title={"LogOut"}
        onClick={handleLogout}
      />
    </ScrollView>
  );
};

export default Profile1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: moderateScale(20),
  },
  myJobsText: {
    fontSize: moderateScale(20),
    fontWeight: "bold",
    
    color: "#333",
    textAlign: "center",
  },
  profileImage: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(40),
    alignSelf: "center",
    marginTop: moderateScale(5),
    fontSize: moderateScale(70),
    color: "#007bff",
  },
  editProfileButton: {
    width: "90%",
    alignSelf: "center",
  },
  editProfileButtonText: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#fff",
  },
  changeProfilePictureText: {
    fontSize: moderateScale(14),
    color: "black",
    textAlign: "center",
    marginTop: moderateScale(5),
    textDecorationLine: "underline",
  },
  userNameText: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    justifyContent: "center",
    marginTop: moderateScale(5),
  },
});
