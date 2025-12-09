import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        flex: 1,
    },
    textContainer: {
        flex: 10,
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    text: {
        color: '#FFF',
        fontSize: 16
    },
    buttonContainer: {
        flex: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        width: 100,
        height: 30,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '800',
    },
})