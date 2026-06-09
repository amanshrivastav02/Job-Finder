import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { verticalScale, moderateScale } from 'react-native-size-matters'
import { Feather, AntDesign } from '@expo/vector-icons'
import { db } from '../../firebaseConfig'
import { collection, getDocs, query, where } from 'firebase/firestore'

const SearchJob = () => {
    const [searchText, setSearchText] = React.useState("");

    const searchJob = async (txt) => {
        if (!txt.trim()) return;

        const jobsQuery = query(
            collection(db, 'Jobs'),
            where('jobTitle', '==', txt)
        )

        const snapshot = await getDocs(jobsQuery)
        console.log(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    }
  return (
    <View style={styles.container}>
        <View style={styles.searchBox}>
          <Feather name="search" size={24} color="black" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search Job Here..." 
            style={styles.input} 
            value={searchText}
            onChangeText={txt => {
                setSearchText(txt);
                searchJob(txt);
            }}
          />
          {searchText!="" && (
            <TouchableOpacity style={styles.filterBtn} onPress={() => setSearchText("")}>
              <AntDesign name="close" size={24} color="black" style={styles.filterIcon} />
            </TouchableOpacity>
          )}
        </View>
      
    </View>
  )
}

export default SearchJob

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    searchBox: {
        width: "90%",
        height: verticalScale(40),
        borderWidth: .4,
        marginTop: moderateScale(20),
        alignSelf: "center",
        borderRadius: moderateScale(30),
        flexDirection: "row",
        alignItems: "center",
      
    },
    searchIcon: {
        marginLeft: moderateScale(10),
    },
    input: {
        flex: 1,
        marginLeft: moderateScale(10),
        backgroundColor: "transparent",
        width: "75%",
        fontSize: moderateScale(16),
        color: "#000",
        height: "100%",
        borderRadius: moderateScale(30),
    },
    filterBtn: {
        marginRight: moderateScale(10),
    },
    filterIcon: {
        color: "black",
        marginRight: moderateScale(10),
        fontSize: moderateScale(18),
    }
})
    