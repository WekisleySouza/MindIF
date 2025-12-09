import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    titleContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    titleText: {
        color: '#FFF',
        fontSize: 48
    },
    emailAndPassContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textInputContainer: {
        flex: 4,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textInput: {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        height: 40,
        width: '75%',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#30F2F2',
        color: '#FFF',
        paddingLeft: 15,
    },
    infoTextContainer: {
        flex: 3,
        width: '69%',
        justifyContent: 'flex-end',
    },
    infoText: {
        color: '#FFF',
        fontSize: 18
    },
    loginButtonContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 15,
        height: 40,
        width: 120,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginText: {
        color: '#FFF',
        fontSize: 18
    },
    otherOptionsContainer: {
        flex: 1,
    },
})