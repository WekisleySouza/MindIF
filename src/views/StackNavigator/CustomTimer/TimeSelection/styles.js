import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    timeSelectionContainer: {
        flex: 2,
        justifyContent: 'center',
    },
    timeContainer: {
        flexDirection: 'row',
        height: 160,
    },
    secondsContainer: {
        flex: 1,

    },
    minutesContainer: {
        flex: 1,
    },
    hoursContainer: {
        flex: 1,
    },
    pointContainer: {
        height: '100%',
        paddingTop: '10%',
    },
    numberContainer: {
        borderTopColor: '#30F2F2',
        borderBottomColor: '#30F2F2',
        borderTopWidth: .5,
        borderBottomWidth: .5,
        height: 80,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    numberText: {
        fontSize: 50,
        color: '#FFF',
    },
    buttonContainer: {
        flex: 1,
        alignItems: 'center',
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        height: 40,
        width: 200,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14
    },
    buttonText: {
        fontSize: 20,
        color: '#FFF',
    },
})