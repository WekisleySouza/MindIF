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
    gamesBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: '#30F2F2',
        borderWidth: 1,
        borderRadius: 5,
        height: 75,
        width: '70%',
        marginBottom: 20,
        flexDirection: 'row',
    },
    gamesBoxName: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gamesBoxPontuation: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gamesBoxText: {
        color: 'white',
        fontSize: 18,
    },
})