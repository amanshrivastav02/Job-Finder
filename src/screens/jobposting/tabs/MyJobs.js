import { StyleSheet, Text, View, TouchableOpacity, FlatList, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useIsFocused, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { moderateScale, verticalScale } from "react-native-size-matters";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from '../../../firebaseConfig';


const MyJobs = () => {
  const navigation = useNavigation();

  const isFocused = useIsFocused();
  const [jobs, setJobs] = useState([]);

  const getMyJobs = async () => {
    try {
      const storedCompany = await AsyncStorage.getItem('companyUser');
      if (!storedCompany) {
        setJobs([]);
        return;
      }
      const companyData = JSON.parse(storedCompany);
      const postedBy = companyData.email || companyData.name || companyData.companyName;
      if (!postedBy) {
        setJobs([]);
        return;
      }
      const q = query(collection(db, 'jobs'), where('postedBy', '==', postedBy));
      const data = await getDocs(q);
      const temp = data.docs.map(item => ({ id: item.id, ...item.data() }));
      await AsyncStorage.setItem('companyJobs', String(temp.length));
      setJobs(temp);
    } catch (error) {
      console.log('getMyJobs error:', error);
      setJobs([]);
    }
  };

  useEffect(() => {
    getMyJobs();
  }, [isFocused]);

  const deleteJob = async (jobId) => {
    try {
      await deleteDoc(doc(db, 'jobs', jobId));
      getMyJobs();
    } catch (error) {
      console.log('deleteJob error:', error);
    }
  };

  return (
    <ScrollView>
      <Text style={styles.myJobsText}>MyJobs</Text>
      {jobs.length > 0 ? (
        <FlatList
          data={jobs}
          keyExtractor={item => item.id}
          renderItem={({ item }) => {
            return (
              <View style={styles.jobItem}>
                <Text style={styles.jobTitle}>{item.jobTitle}</Text>
                <Text style={styles.jobDescription}>{item.jobDescription}</Text>
                <Text style={styles.jobLocation}>{"Experience: " + item.experience}</Text>
                <Text style={styles.jobSalary}>{"Salary: " + item.salaryPackage + "L/annum"}</Text>
                <Text style={styles.jobCategory}>{"Category: " + item.selectedCategory}</Text>
                <Text style={styles.jobSkills}>{"Skills: " + (Array.isArray(item.skills) ? item.skills.join(', ') : item.skills || 'N/A')}</Text>
                <View style={styles.bottomView}>
                  <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditJob', { jobId: item.id })}>
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteButton} onPress={() => deleteJob(item.id)}>
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )
          }}
        />
      ) : (
        <View style={styles.noJobsView}>
          <Text>No jobs found</Text>
        </View>
      )}
      
    </ScrollView>
  )
}

export default MyJobs

const styles = StyleSheet.create({
  jobItem: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: moderateScale(20),
    padding: moderateScale(15),
    marginTop: moderateScale(10),
  },
  jobTitle: {
    fontSize: moderateScale(18),
    fontWeight: '600',
    color: '#333',
  },
  jobDescription: {
    fontSize: moderateScale(16),
    color: '#666',
    marginTop: moderateScale(5),
  },
  jobLocation: {
    fontSize: moderateScale(14),
    color: '#888',
  },
  jobSalary: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#007bff',
  },
  jobCategory: {
    fontSize: moderateScale(14),
    color: '#555',
  },
  jobSkills: {
    fontSize: moderateScale(14),
    color: '#555',
  },

  jobPostedDate: {
    fontSize: moderateScale(12),
    color: '#ccc',
  },
  bottomView:{
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: moderateScale(10),
    alignItems: 'center',
    marginTop: moderateScale(10),
    paddingVertical: moderateScale(5),
  },
  editButton: {
    width: '40%',
    height: verticalScale(20),
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: moderateScale(10),
    backgroundColor: '#007bff',
    paddingVertical: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',

  },
  deleteButton: {
    width: '40%',
    height: verticalScale(20),
    borderWidth: 1,
    borderColor: '#dc3545',
    borderRadius: moderateScale(10),
    backgroundColor: '#dc3545',
    paddingVertical: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  noJobsView: {
    width: '100%',
    height: verticalScale(200),
    alignItems: 'center',
    justifyContent: 'center',
  },
  myJobsText: {
    fontSize: moderateScale(30),
    fontWeight: '600',
    color: '#333',
    marginBottom: moderateScale(10),
    textAlign: 'center',
  },
})