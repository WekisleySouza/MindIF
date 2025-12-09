import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    optionsContainer: {
        flex: 3,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonContainer: {
        flex: 1,
        alignItems: 'center',
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: 43,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',

    },
    textButton: {
        textDecorationLine: 'underline',
        color: '#FFF',
        fontSize: 20,
    },
})