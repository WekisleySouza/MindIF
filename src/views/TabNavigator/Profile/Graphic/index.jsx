import React from "react"
import { View, Text } from "react-native"
import { calculatePercent, fillArrayNumbers } from "./functions"
import { styles } from "./styles"

export default props => {
    const range = props.range

    function createYAxis(){
        const numbers = fillArrayNumbers().reverse().map( (value, index) => {
            return (
                <View key={index} style={styles.textYAxisContainer}>
                    <Text key={index} style={styles.textYAxis}>{value}</Text>
                </View>
            )
        })
        return <View style={{flex: 1}}>{numbers}</View>
    }

    function createXAxis(){
        const name = ['Dom', 'Seg', 'Ter','Qua', 'Qui', 'Sex', 'Sab']
        return fillArrayNumbers('x').map( (value, index) => {
            return (
                <View key={index} style={styles.textXAxisContainer}>
                    <Text key={index} style={styles.textXAxis}>{name[index]}</Text>
                </View>
            )
        })
    }

    function createLines(){
        const lines = Array(6).fill(0).map((_ , index) => {
            return (
                <View key={index} style={styles.lines}/>
            )
        })
        return <View style={{flex: 1}}>{lines}</View>
    }

    function createColumns(rangeList){
        return rangeList.map( (value, index) => {
            return (
                <View key={index} style={styles.columns}>
                    <View key={index} style={{
                        height: calculatePercent(value), 
                        width: '100%',
                        backgroundColor: '#30F2F2',
                    }}/>
                </View>
            )
        })
    }

    return (
        <View style={styles.container}>
            <View>
                <View style={styles.centerContainer}>
                    <View style={styles.yAxisContainer}>
                        {createYAxis()}
                    </View>
                    <View style={styles.linesContainer}>
                        {createLines()}
                        <View style={styles.columnsContainer}>
                            <View style={{width: '5%'}}/>
                                {createColumns(range)}
                            <View/>
                        </View>
                    </View>
                </View>
                    
                <View style={styles.xAxisContainer}>
                    <View style={styles.textXWeekAxisContainer}>
                        <Text style={[styles.textXAxis, { fontSize: 14 }]}>Dia</Text>
                    </View>
                    <View style={styles.textXNumbersAxisContainer}>
                        {createXAxis()}
                    </View>
                </View>
            </View>
        </View>
    )
}