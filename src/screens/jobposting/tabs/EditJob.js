import { StyleSheet, Text, View,TouchableOpacity,ScrollView, Modal, FlatList } from "react-native";
import React from "react";
import { moderateScale, verticalScale } from "react-native-size-matters";
import {Ionicons} from '@expo/vector-icons';
import CustomTextInput from "../../../common/CustomTextInput";
import CustomSolidBtn from "../../../common/CustomSolidBtn";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import CustomDropDown from "../../../common/CustomDropDown";
import { useRoute } from "@react-navigation/native";

const categoryOptions = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "QA Engineer",
  "Product Manager",
];

const skillsOptions = [
  "React Native",
  "JavaScript",
  "TypeScript",
  "Firebase",
  "Node.js",
  "UI/UX",
];

const EditJob = () => {

    const route = useRoute();
    const params = route?.params || {};
    const {
      jobId,
      jobTitle: routeJobTitle,
      jobDescription: routeJobDescription,
      experience: routeExperience,
      salaryPackage: routeSalaryPackage,
      company: routeCompany,
      category: routeCategory,
      skills: routeSkills,
    } = params;

    const [jobTitle, setJobTitle] = React.useState(routeJobTitle || "");
    const [badJobTitle, setBadJobTitle] = React.useState("");
    const [jobDescription, setJobDescription] = React.useState(routeJobDescription || "");
    const [badJobDescription, setBadJobDescription] = React.useState("");
    const [experience, setExperience] = React.useState(routeExperience || "");
    const [badExperience, setBadExperience] = React.useState("");
    const [salaryPackage, setSalaryPackage] = React.useState(routeSalaryPackage || "");
    const [badSalaryPackage, setBadSalaryPackage] = React.useState("");
    const [company, setCompany] = React.useState(routeCompany || "");
    const [badCompany, setBadCompany] = React.useState("");
    const [openCategoryModal, setOpenCategoryModal] = React.useState(false);
    const [openSkillsModal, setOpenSkillsModal] = React.useState(false);
    const [selectedCategory, setSelectedCategory] = React.useState(routeCategory || 'Select Category');
    const [badCategory, setBadCategory] = React.useState("");
    const [selectedSkills, setSelectedSkills] = React.useState(Array.isArray(routeSkills) ? routeSkills : []);
    const [badSkills, setBadSkills] = React.useState("");
    const navigation = useNavigation();

    const updateJob = async () => {
      if (!jobId) {
        alert("Job ID is missing. Cannot update this job.");
        return;
      }

      try {
        const storedCompany = await AsyncStorage.getItem("companyUser");

        if (!storedCompany) {
          alert("Please login first");
          return;
        }

        const companyData = JSON.parse(storedCompany);

        const jobDoc = doc(db, "jobs", jobId);
        await updateDoc(jobDoc, {
          postedBy: companyData.email || companyData.name || "unknown",
          posterName: companyData.name || companyData.companyName || "Company",
          companyName: companyData.companyName || companyData.name || "Company",
          jobTitle,
          jobDescription,
          experience,
          salaryPackage,
          company,
          skills: selectedSkills,
          category: selectedCategory,
          updatedAt: serverTimestamp(),
        });

        alert("Job updated successfully");
        navigation.goBack();
      } catch (error) {
        console.error("Failed to update job:", error);
        alert("Failed to update job");
      }
    };

    const toggleSkill = (skill) => {
      setSelectedSkills((currentSkills) =>
        currentSkills.includes(skill)
          ? currentSkills.filter((item) => item !== skill)
          : [...currentSkills, skill]
      );
    };

    const validateInputs = () => {
      let validjobTitle = true;
      let validjobDescription = true;
      let validExperience = true;
      let validSalaryPackage = true;
      let validCompany = true;
      let validCategory = true;
      let validSkills = true;

      if(jobTitle==="") {
        setBadJobTitle("Job title is required");
        validjobTitle = false;
      } else {
        validjobTitle = true;
        setBadJobTitle("");
      }

        if(jobDescription==="") {
        setBadJobDescription("Job description is required");
        validjobDescription = false;
      } else {
        validjobDescription = true;
        setBadJobDescription("");
      }

        if(experience==="") {
        setBadExperience("Experience is required");
        validExperience = false;
      }
         else {
        validExperience = true;
        setBadExperience("");
      }

        if(salaryPackage==="") {
        setBadSalaryPackage("Salary package is required");
        validSalaryPackage = false;
      }
      else {
        validSalaryPackage = true;
        setBadSalaryPackage("");
      }

        if(company==="") {
        setBadCompany("Company name is required");
        validCompany = false;
      }
      else {
        validCompany = true;
        setBadCompany("");
      }

        if(selectedCategory==="Select Category") {
        setBadCategory("Category is required");
        validCategory = false;
      }
      else {
        validCategory = true;
        setBadCategory("");
      }

        if(selectedSkills.length===0) {
        setBadSkills("At least one skill is required");
        validSkills = false;
      } 
        else {
        validSkills = true;
        setBadSkills("");
      }
    }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />{" "}
        </TouchableOpacity>
        <Text
          style={{
            fontSize: moderateScale(16),
            fontWeight: "bold",
            marginLeft: moderateScale(10),
          }}
        >
          Edit Job
        </Text>
      </View>
      <ScrollView style={styles.scrollViewContainer}>
      <CustomTextInput
              title={"Job Title"}
              placeholder={"Enter job title"}
              value={jobTitle}
              onChangeText={(txt) => setJobTitle(txt)}
            />
            {badJobTitle !== "" && <Text style={styles.errorText}>{badJobTitle}</Text>}

            <CustomTextInput
              title={"Job Description"}
              placeholder={"Enter job description"}
              value={jobDescription}
              onChangeText={(txt) => setJobDescription(txt)}
            />
            {badJobDescription !== "" && <Text style={styles.errorText}>{badJobDescription}</Text>}

            <CustomDropDown
              title={"Select Skills"}
              placeholder={"Choose required skills"}
              value={selectedSkills.join(", ")}
              onClick={() => setOpenSkillsModal(true)}
            />
            {badSkills !== "" && <Text style={styles.errorText}>{badSkills}</Text>}

            <CustomDropDown
              title={"Category"}
              placeholder={"Enter job category"}
              value={selectedCategory === "Select Category" ? "" : selectedCategory}
              onClick={() => setOpenCategoryModal(true)}
            />
            { badCategory !== "" && <Text style={styles.errorText}>{badCategory}</Text> }
            
            <CustomTextInput
              title={"Experience"}
              placeholder={"Enter required experience"}
              value={experience}
              onChangeText={(txt) => setExperience(txt)}
              keyboardType="number-pad"
            />
            {badExperience !== "" && <Text style={styles.errorText}>{badExperience}</Text>}
            <CustomTextInput
              title={"Salary Package"}
              placeholder={"Enter salary package"}
              value={salaryPackage}
              onChangeText={(txt) => setSalaryPackage(txt)}
              keyboardType="number-pad"
            />
            {badSalaryPackage !== "" && <Text style={styles.errorText}>{badSalaryPackage}</Text>}
            <CustomTextInput
              title={"Company"}
              placeholder={"Enter company name"}
              value={company}
              onChangeText={(txt) => setCompany(txt)}
            />
            {badCompany !== "" && <Text style={styles.errorText}>{badCompany}</Text>}
            <CustomSolidBtn title={"Edit Job"} onClick={() => {
              if (validateInputs()) {
                updateJob();
              }
            }} style={styles.solidBtn} />
            <Modal visible={openSkillsModal} transparent animationType="slide" onRequestClose={() => setOpenSkillsModal(false)}>
              <View style={styles.modalContainer}>
                <View style={styles.listingView}>
                  <Text style={[styles.listingTitle, {marginTop: moderateScale(20)}]}>Select Skills</Text>
                  <FlatList
                    data={skillsOptions}
                    keyExtractor={(item, index) => `${item}-${index}`}
                    renderItem={({ item }) => {
                      const isSelected = selectedSkills.includes(item);

                      return (
                        <TouchableOpacity
                          style={styles.profileItem}
                          onPress={() => toggleSkill(item)}
                        >
                          <Text style={isSelected ? styles.selectedItemText : null}>{item} {isSelected ? "✓" : ""}</Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setOpenSkillsModal(false)}
                  >
                    <Text style={styles.closeButtonText}>Done</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
            <Modal visible={openCategoryModal} transparent animationType="slide" onRequestClose={() => setOpenCategoryModal(false)}>
              <View style={styles.modalContainer}>
                <View style={styles.listingView}>
                  <Text style={[styles.listingTitle, {marginTop: moderateScale(20)}]}>Select Job Category</Text>
                  <FlatList
                    data={categoryOptions}
                    keyExtractor={(item, index) => `${item}-${index}`}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.profileItem}
                        onPress={() => {
                          setSelectedCategory(item);
                          setOpenCategoryModal(false);
                        }}
                      >
                        <Text>{item}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>
        </ScrollView>
    </View>
  );
};

export default EditJob;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    width: "100%",
    height: verticalScale(45),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingLeft: moderateScale(20),
  },
    errorText: {
    color: "red",
    marginTop: verticalScale(5),
    marginLeft: moderateScale(20),
  },
    solidBtn: {
     width: "90%",
    height: verticalScale(45),
    alignSelf: "center",
    marginTop: verticalScale(30),
  },
    scrollViewContainer: {
    width: "100%",
    paddingTop: verticalScale(20),
  },

    modalContainer: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.6)",
      width: "100%",
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
    },
    listingView: {
      backgroundColor: "#fff",
      width: "90%",
      height: "80%",
      borderRadius: moderateScale(10),
      padding: moderateScale(20),
    },
    profileItem: {
      width: "100%",
      height: verticalScale(40),
      justifyContent: "center",
      paddingLeft: moderateScale(10),
      alignSelf: "center",
      borderBottomWidth: 0.4,
    },
    listingTitle: {
      fontSize: moderateScale(16),
      fontWeight: "bold",
    },
    selectedItemText: {
      color: "#000",
      fontWeight: "bold",
    },
    closeButton: {
      marginTop: moderateScale(15),
      alignSelf: "flex-end",
      backgroundColor: "#000",
      paddingHorizontal: moderateScale(16),
      paddingVertical: moderateScale(10),
      borderRadius: moderateScale(8),
    },
    closeButtonText: {
      color: "#fff",
      fontWeight: "bold",
    },
});
