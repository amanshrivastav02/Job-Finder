import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { Feather } from "@expo/vector-icons";
import { SimpleLineIcons } from "@expo/vector-icons";
import { verticalScale, scale } from "react-native-size-matters";
import Applies from "./tabs/Applies";
import Inbox from "./tabs/Inbox";
import Home from "./tabs/Home";
import Profile from "./tabs/Profile";

const DrawerScreen = () => {
  const [currentTab, setCurrentTab] = React.useState(0);

  return (
    <View style={styles.container}>
      {currentTab === 0 ? (
        <Home />
      ) : currentTab === 1 ? (
        <Applies />
      ) : currentTab === 2 ? (
        <Inbox />
      ) : (
        <Profile />
      )}
      <View style={styles.bottomView}>
        <TouchableOpacity style={styles.bottomTab} onPress={() => setCurrentTab(0)}>
          <AntDesign name="home" size={24} color="black" />{" "}
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomTab} onPress={() => setCurrentTab(1)}>
          <Feather name="send" size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomTab} onPress={() => setCurrentTab(2)}>
          <Feather name="message-circle" size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomTab} onPress={() => setCurrentTab(3)}>
          <SimpleLineIcons name="user" size={24} color="black" />
        </TouchableOpacity>
        <View style={styles.seperator}></View>
      </View>
    </View>
  );
};

export default DrawerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  bottomView: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: verticalScale(30),
    backgroundColor: "#f8f8f8",
    shadowColor: "rgba(0, 0, 0, 0.5)",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 5, 
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderTopWidth: 1, 
    borderTopColor: "black", 
  },
  tabIcon: {
    width: scale(24),
    height: scale(24),
    justifyContent: "center",
    alignItems: "center",
  },

  bottomTab: {
    width: "20%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
 
});
