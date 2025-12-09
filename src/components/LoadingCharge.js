import React, { Component } from "react"
import { View, StyleSheet, Image } from "react-native"

export default class Roll extends Component {
    constructor(props){
        super(props)

        this.state = {
            time: 0,
            deg: 0,
            roll: null,
        }

        this.spinn()
      
    }

    spinn = () => {
        this.state.roll = setInterval(() => {
            if(this.state.time < 60000){
                let newState = this.state
                newState.time += 110
                this.setState(newState)
                this.updateState()
            }else{
                clearInterval(this.state.roll)
            }
        }, 110)
    }

    updateState(){
        let newState = this.state
        newState.deg = newState.deg >= 360 ? 0 : newState.deg + 24
        this.setState(newState)
    }

    render(){
        return (
            <View style={styles.container}>
                <Image 
                    source={require('../icons/loading.png')}
                    style={[styles.img, {transform: [{rotate: `${this.state.deg}deg`}]}]}    
                />
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 100,
        width: 60,
        height : 60,
    },
    img: {
        width: '90%',
        height: '90%',
    }
})