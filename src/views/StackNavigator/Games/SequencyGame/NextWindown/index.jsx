import React from "react"
import { Modal, Text, View, TouchableOpacity } from "react-native"
import { styles } from "./styles"

export default props => {
    let buttonTxt = props.msg == 'Parabéns! Vamos continuar?' ? 'Continuar' : 'Jogar novamente'  
    return (
        <Modal
            transparent={true}
            visible={props.isVisible}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.container}>
                <View style={styles.popupContainer}>
                    <View style={styles.winMsgContainer}>
                        <Text style={styles.winMsgText}>{props.msg}</Text>
                    </View>
                    <View style={styles.pontuationTextContainer}>
                        <Text style={styles.pontuationText}>Nível atingido: {props.level}</Text>
                    </View>
                    <View style={styles.buttonContainer}>
                        <View style={styles.exitButtonContainer}>
                            <View style={styles.exitButton}>
                                <TouchableOpacity 
                                    onPress={() => props.continueAction()}
                                    style={[{flex: 1}, styles.center]}
                                >
                                    <Text style={styles.buttonText}>{buttonTxt}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.continueButtonContainer}>
                            <View style={styles.continueButton}>
                                <TouchableOpacity
                                    onPress={() => props.exitAction()}
                                    style={[{flex: 1}, styles.center]}
                                >
                                    <Text style={styles.buttonText}>Sair</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}