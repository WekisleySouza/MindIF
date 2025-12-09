import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    center: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    popupContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        width: '85%',
        height: 300,
        borderWidth: 1,
        borderRadius: 6,
        borderColor: '#30F2F2',
    },
    winMsgContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    winMsgText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    pontuationTextContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pontuationText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    buttonContainer: {
        flex: 3,
    },
    continueButtonContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    exitButtonContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    continueButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: '70%',
        width: '70%',
        borderRadius: 33,
        alignItems: 'center',
        justifyContent: 'center',
    },
    exitButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: '70%',
        width: '70%',
        borderRadius: 33,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
})