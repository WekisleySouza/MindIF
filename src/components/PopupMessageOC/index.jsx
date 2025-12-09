import { Modal, View, TextInput, TouchableOpacity, Text } from "react-native"
import { styles } from "./styles"

export default props => {
    return (
        <Modal
            transparent={true}
            visible={true}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.container}>
                <View style={styles.changeContainer}>
                    <View style={styles.warningContainer}>
                        <Text style={styles.warnningText}>
                            {props.msg}
                        </Text>
                    </View>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Digite o novo nome..."
                            cursorColor='#FFF'
                            placeholderTextColor='#FFF'
                            onChangeText={text => props.onChangeText(text)}
                        />
                    </View>
                    <View style={styles.buttonsContainer}>
                        <View style={styles.buttonCancelContainer}>
                            <TouchableOpacity onPress={() => props.onCancel()}>
                                <View style={styles.button}>
                                    <Text style={styles.text}>Cancelar</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.buttonConfirmContainer}>
                            <TouchableOpacity onPress={() => props.onConfirm()}>
                                <View style={styles.button}>
                                    <Text style={styles.text}>Confirmar</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )
}