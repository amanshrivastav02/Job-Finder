// Highlight: Import ScrollView from 'react-native', NOT 'react-native-web'
import { StyleSheet, View, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import NoLoginComponents from '../../../common/NoLoginComponents'
import CustomSolidBtn from '../../../common/CustomSolidBtn'

const Applies = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
      >
        <NoLoginComponents
          desc="Track all your applied jobs here. Create an account to view application status."
          heading="One place to track all your applications"
        />
      </ScrollView>
      
     
    </SafeAreaView>
  )
}

export default Applies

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
