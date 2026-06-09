import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  moderateScale,
  moderateVerticalScale,
  verticalScale,
  scale,
} from "react-native-size-matters";
import CustomSolidBtn from "../../common/CustomSolidBtn";
import { TouchableOpacity } from "react-native";
import {
  Entypo,
  MaterialIcons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons"; // Combined clean imports
import MyJobs from "./tabs/MyJobs";
import SearchCandidate from "./tabs/SearchCandidate";
import Chats from "./tabs/Chats";
import Profile1 from "./tabs/Profile1"; 
import AddJob from "./tabs/AddJob";

const DashboardForCompany = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const Navigation = useNavigation();
  //   const navigation = useNavigation();
  //   const route = useRoute();
  //   const [company, setCompany] = useState(null);

  //   useEffect(() => {
  //     const loadCompany = async () => {
  //       if (route.params?.company) {
  //         setCompany(route.params.company);
  //         await AsyncStorage.setItem('companyUser', JSON.stringify(route.params.company));
  //         return;
  //       }

  //       const storedCompany = await AsyncStorage.getItem('companyUser');
  //       if (storedCompany) {
  //         setCompany(JSON.parse(storedCompany));
  //       } else {
  //         navigation.replace('LoginForCompany');
  //       }
  //     };

  //     loadCompany();
  //   }, [route.params, navigation]);

  //   const handleLogout = async () => {
  //     await AsyncStorage.removeItem('companyUser');
  //     navigation.replace('LoginForCompany');
  //   };

  return (
    <View style={styles.container}>
      {selectedTab == 0 ? (
        <MyJobs />
      ) : selectedTab == 1 ? (
        <SearchCandidate />
      ) : selectedTab == 2 ? (
        <Chats/>
      ) :  (
        <Profile1 onJobsClick={()=>{
          alert('My Jobs clicked');
          setSelectedTab(0);
        }}/>
      ) 
      }
      <View style={styles.bottomView}>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => setSelectedTab(0)}
        >
          <Entypo
            name="home"
            size={24}
            color={selectedTab === 0 ? "red" : "gray"}
            style={[
              styles.tabIcon,
              {
                borderTopWidth: selectedTab === 0 ? 2 : 0,
                borderTopColor: selectedTab === 0 ? "red" : "transparent",
              },
            ]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => setSelectedTab(1)}
        >
          <MaterialIcons
            name="person-search"
            size={24}
            color={selectedTab === 1 ? "red" : "gray"}
            justifyContent="center"
            alignItems="center"
            style={[
              styles.tabIcon,
              {
                borderTopWidth: selectedTab === 1 ? 2 : 0,
                borderTopColor: selectedTab === 1 ? "red" : "transparent",
              },
            ]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => {
            // setSelectedTab(2)
            Navigation.navigate("AddJob");
          }}
        >
          <MaterialIcons
            name="add-box"
            size={24}
            color={selectedTab === 2 ? "red" : "black"}
            style={[
              styles.tabIcon,
              // {
              //   borderTopWidth: selectedTab === 2 ? 2 : 0,
              //   borderTopColor: selectedTab === 2 ? "red" : "transparent",
              // },
            ]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => setSelectedTab(2)}
        >
          <MaterialCommunityIcons
            name="chat"
            size={24}
            color={selectedTab === 2 ? "red" : "gray"}
            style={[
              styles.tabIcon,
              {
                borderTopWidth: selectedTab === 2 ? 2 : 0,
                borderTopColor: selectedTab === 2 ? "red" : "transparent",
              },
            ]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => setSelectedTab(3)}
        >
          <FontAwesome5
            name="user-alt"
            size={24}
            color={selectedTab === 3 ? "red" : "gray"}
            style={[
              styles.tabIcon,
              {
                borderTopWidth: selectedTab === 3 ? 2 : 0,
                borderTopColor: selectedTab === 3 ? "red" : "transparent",
              },
            ]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DashboardForCompany;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    marginBottom: moderateVerticalScale(16),
  },
  welcomeText: {
    fontSize: moderateScale(18),
    textAlign: "center",
    marginBottom: moderateVerticalScale(32),
    color: "#333",
  },
  bottomView: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: verticalScale(30),
    backgroundColor: "#f8f8f8",
    shadowColor: "rgba(0, 0, 0, 0.5)",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 1 }, // Fixed layout keys
    elevation: 5, // Android wrapper shadow
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderTopWidth: 1, 
    borderTopColor: "black",
  },
  bottomTab: {
    width: "20%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  tabIcon: {
    width: scale(24),
    height: scale(24),
    justifyContent: "center",
    alignItems: "center",
  },
});
