import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    titleContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: '11%',
    },
    titleText: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: '600',
    },
    inputContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderColor: '#30F2F2',
        borderWidth: 1,
        borderRadius: 23,
        width: '80%',
        height: 40,
        paddingLeft: 20,
        color: '#FFF',
    },
    buttonContainer: {
        flex: 1,
        alignItems: 'center',
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 14,
        height: 40,
        width: '40%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 22,
    },
    termsContainer: {
        flex: 2,
        flexDirection: 'row',
        justifyContent: 'center',
        paddingTop: '20%'
    },
    selectionBoxContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 2,
        height: 20,
        width: 20,
        alignItems: 'center',
        alignContent: 'center',
        marginRight: 10
    },
    termsText: {
        color: '#FFF',
        fontSize: 14,
    },
})