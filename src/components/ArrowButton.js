import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

export default props => {
    return (
      <TouchableOpacity
        style={styles.button} 
        onPress={() => {
          if(props.aditionalFunction){
            props.aditionalFunction()
          }
          props.navigation.goBack()
        }}>
        <View style={styles.arrow}>
            <View style={styles.triangleShapeView}/>
            <View style={styles.lineShapeView}/>
        </View>
      </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
  button: {
    width: 30,
    height: 30,
    justifyContent: 'center'
  },
  triangleShapeView: {
      width: 0,
      height: 0,
      borderTopWidth: 5,
      borderRightWidth: 10,
      borderBottomWidth: 5,
      borderStyle: 'solid',
      backgroundColor: 'transparent',
      borderTopColor: "transparent",
      borderLeftColor: 'transparent',
      borderRightColor: '#FFF',
      borderBottomColor: 'transparent',
      
    },
    lineShapeView: { 
      width: 8, 
      height: 2, 
      backgroundColor: '#FFF',
      marginTop: 4,
    },
    arrow: {
      flexDirection: 'row',
    }
})