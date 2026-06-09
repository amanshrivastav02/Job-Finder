import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import NoLoginComponents from '../../../common/NoLoginComponents'

const Inbox = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
          <ScrollView 
            style={styles.scrollView} 
            contentContainerStyle={styles.scrollContent}
          >
            <NoLoginComponents
              desc="Talk to any recruiter for getting a job recommendation from MNCs."
              heading=" You can chat with recruiters of MNCs"
            />
          </ScrollView>
          
         
        </SafeAreaView>
      )
    }

export default Inbox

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