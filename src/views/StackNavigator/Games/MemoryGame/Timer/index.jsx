import React, { Component} from 'react'
import { Text, View } from 'react-native'
import { styles } from './styles'

export default class Timer extends Component {
    constructor(props){
        super(props)

        this.state = {
            timer: null,
        }
    }
    
    componentDidUpdate = () => {
        this.startStop()
    }

    initiateTimer = () => {
        this.state.timer = setInterval(() => {
            if(!this.props.isPaused){
                newState = this.state
                this.props.changeFunction(this.props.time + 1)
                this.setState(newState)
            }
        }, 1000)
    }

    startStop = () => {
        if(this.state.timer === null){
            this.initiateTimer()
        }
    }

    render(){
        const minutes = this.props.isPaused ? 0 : Math.trunc((this.props.time % 3600) / 60)
        const seconds = this.props.isPaused ? 0 : (this.props.time % 60)
        return (
            <View style={styles.container}>
                <Text style={styles.text}>
                    {minutes < 10 ? '0' : false}
                    {minutes}
                    :
                    {seconds < 10 ? '0' : false}
                    {seconds}
                </Text>
            </View>
        )
    }

}