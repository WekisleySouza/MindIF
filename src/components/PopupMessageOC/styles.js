import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    changeContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: 300,
        width: '85%',
        borderRadius: 10,
    },
    warningContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    warnningText: {
        height: '100%',
        width: '90%',
        color: '#FFF',
        fontSize: 18,
        textAlignVertical: 'center',
        textAlign: 'center',
    },
    inputContainer: {
        flex: 3,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        color: '#FFF',
        fontSize: 15,
        height: 35,
        width: '90%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderColor: '#30F2F2',
        borderWidth: 1,
        borderRadius: 10,
        paddingLeft: 13,
        paddingTop: 4,
    },
    buttonsContainer: {
        flex: 2,
        flexDirection: 'row',
    },
    buttonCancelContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonConfirmContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        height: 35,
        width: 120,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#FFF',
        fontSize: 18
    },
})