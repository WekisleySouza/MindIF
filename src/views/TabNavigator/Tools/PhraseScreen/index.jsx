import React from "react"
import { Modal, View, Text, TouchableOpacity, ScrollView } from "react-native"
import { styles } from "./styles"

randomNumber = (max, min) => { 
    let valor = Math.random() * (max - min) + min
    return Math.floor(valor)
}

getRandomPhrase = phrases => {
    const index = randomNumber(0, phrases.length)
    return phrases[index]
}

export default props => {
    const phrase = props.phrases ? getRandomPhrase(props.phrases) : {author: 'Desconhecido', phrase: 'Na falta de ideia, estou deixando esta frase aleatória.'}

    return (
        <Modal
            transparent={true}
            visible={props.isVisible}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.constainer}>
                <View style={{ flex: 1 }}/>
                <View style={styles.floatingContainer}>
                    <View style={styles.phraseContainer}>
                        <ScrollView style={styles.phraseScrollContainer}>
                            <Text style={styles.phraseText}>{phrase.phrase}</Text>
                        </ScrollView>
                    </View>
                    <View style={styles.authorContainer}>
                        <Text style={styles.authorText}>~ {phrase.author}</Text>
                    </View>
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={props.onCancel}>
                        <View style={styles.button}>
                            <Text style={styles.buttonText}>Sair</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}