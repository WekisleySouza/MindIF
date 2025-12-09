import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        width: '100%',
        height: 35,
        borderRadius: 10,
        flexDirection: 'row',
    },
    textContainer: {
        justifyContent: 'center',
        paddingLeft: 12,
        flex: 9,
    },
    text: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '100',
    },
    arrowContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
})