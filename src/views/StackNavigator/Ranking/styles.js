import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    headerContainerText: {
        color: 'white',
        fontSize: 26,
    },
    listContainer: {
        flex: 4,
        width: '90%',
    },
    notDisponibleMsg: {
        height: '100%',
        width: '90%',
        color: '#FFF',
        fontSize: 18,
        textAlignVertical: 'center',
        textAlign: 'center',
    },
    userBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        height: 50,
        width: '100%',
        marginBottom: 20,
        borderRadius: 5,
        flexDirection: 'row',
    },
    userBoxName: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userBoxPontuation: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userBoxText: {
        color: 'white',
        fontSize: 18,
    },
})