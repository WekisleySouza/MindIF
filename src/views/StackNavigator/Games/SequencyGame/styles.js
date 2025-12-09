import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        flex: 1,
        flexDirection:'row',
    },
    headerContainerText: {
        color: 'white',
        fontSize: 20,
    },
    headerTimerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    headerPointsContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    gameContainer: {
        flex: 7,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fieldContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        height: '85%',
        width: '90%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'center',
    },
})