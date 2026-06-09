import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import NoLoginComponents from '../../../common/NoLoginComponents'

const Profile = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
          <ScrollView 
            style={styles.scrollView} 
            contentContainerStyle={styles.scrollContent}
          >
            <NoLoginComponents
              desc="Manage your Professional Profile and Portfolio in one place for attracting many jobs"
              heading="Easy Manage for Profile/Portfolio"
            />
          </ScrollView>
          
         
        </SafeAreaView>
      )
    }

export default Profile

const styles = StyleSheet.create({
   safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1, 
    justifyContent: 'center', 
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: '#fff', 
  },
})