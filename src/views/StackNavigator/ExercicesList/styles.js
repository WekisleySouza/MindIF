import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    inputContainer: {
        width: '80%',
        height: '15%',
        borderBottomColor: '#30F2F2',
        borderBottomWidth: 1,
        justifyContent: 'center',
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        width: '100%',
        alignItems: 'center',
        height: 40,
        borderRadius: 12,
        paddingLeft: 20,
        fontSize: 15,
        color: '#FFF',
    },
    buttonsListContainer: {
        height: '50%',
        width: '80%',
    },
    button: {
        height: 60,
        width: '100%',
        borderColor: '#30F2F2',
        borderRadius: 25,
        borderWidth: 1,
        marginTop: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textButton: {
        color: '#FFF',
        fontSize: 18
    },
    startButtonContainer: {
        height: "20%",
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    startButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: 48,
        width: '70%',
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    startButtonText: {
        color: '#FFF',
        fontSize: 23,
        textDecorationLine: 'underline',
    },
})