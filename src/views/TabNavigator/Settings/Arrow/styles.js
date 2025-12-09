import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    arrowContainer: {
        width: '20%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    arrow: {
        flexDirection: 'column',
        height: 13,
        width: 5,
    },
    arrowLineTop: {
        backgroundColor: '#FFF',
        width: 2,
        height: 9,
        transform: [{rotate: '135deg'}],
        position: 'absolute',
    },
    arrowLineBottom: {
        backgroundColor: '#FFF',
        width: 2,
        height: 9,
        transform: [{rotate: '45deg'}],
        position: 'absolute',
        marginTop: 5,
    },
})