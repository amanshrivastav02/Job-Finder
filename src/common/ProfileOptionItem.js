import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { moderateScale } from "react-native-size-matters";
import { MaterialIcons } from "@expo/vector-icons";

const ProfileOptionItem = ({ title, icon, onClick }) => {
  return (
    <TouchableOpacity onPress={onClick}
      style={{
        width: "90%",
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: moderateScale(20),
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {icon}
        <Text style={{ marginLeft: moderateScale(15) }}>{title}</Text>
      </View>
      <MaterialIcons name="keyboard-arrow-right" size={24} color="black" />
    </TouchableOpacity>
  );
};

export default ProfileOptionItem;

const styles = StyleSheet.create({});
