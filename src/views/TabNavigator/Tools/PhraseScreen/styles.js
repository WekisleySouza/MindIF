import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    constainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        alignItems: 'center',
    },
    floatingContainer: {
        flex: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        height: '40%',
        width: '90%',
        alignItems: 'center',
        borderColor: '#30F2F2',
        borderWidth: 1,
        borderRadius: 10,
    },
    phraseContainer: {
        flex: 6,
        width: '95%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
    },
    phraseScrollContainer: {
        flex: 1,
    },
    phraseText: {
        color: '#FFF',
    },
    authorContainer: {
        flex: 2,
        width: '100%',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingRight: 20,
    },
    authorText: {
        color: '#FFF',

    },
    buttonContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        height: 40,
        width: 110,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20,
    },
})