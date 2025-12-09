import React from 'react'
import { View, Modal, Text, TouchableOpacity } from 'react-native'
import { styles } from './styles'

export default props => {

    continueActionButton = () => {
        props.continueAction()
    }
    
    exitActionButton = () => {
        props.exitAction()
    }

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
                        <Text style={styles.winMsgText}>PARABÉNS! Deseja continuar?</Text>
                    </View>
                    <View style={styles.pontuationTextContainer}>
                        <Text style={styles.pontuationText}>Pontuação: {props.pontuation}</Text>
                    </View>
                    <View style={styles.buttonContainer}>
                        <View style={styles.exitButtonContainer}>
                            <View style={styles.exitButton}>
                                <TouchableOpacity 
                                    onPress={() => continueActionButton()}
                                    style={[{flex: 1}, styles.center]}
                                >
                                    <Text style={styles.buttonText}>Continuar</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.continueButtonContainer}>
                            <View style={styles.continueButton}>
                                <TouchableOpacity
                                    onPress={() => exitActionButton()}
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