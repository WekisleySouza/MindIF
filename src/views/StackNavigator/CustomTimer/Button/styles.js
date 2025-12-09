import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 15,
        flexDirection: 'row',
        width: '88%',
        height: 60,
        marginBottom: 15,
    },
    iconContainer: {
        width: '20%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconCircle: {
        height: '83%',
        width: '75%',
        borderColor: '#32F2F2',
        borderWidth: 1,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        width: '60%',
        paddingLeft: 10,
    },
    titleContainer: {
        
    },
    titleText: {
        fontSize: 18,
        color: '#30F2F2',
    },
    subTitleContainer: {
        
    },
    subTitleText: {
        fontSize: 15,
    },
    arrowContainer: {
        width: '20%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    arrow: {
        flexDirection: 'column',
        height: 25,
        width: 5,
    },
    arrowLineTop: {
        backgroundColor: '#FFF',
        width: 4,
        height: 15,
        transform: [{rotate: '135deg'}],
        position: 'absolute',
    },
    arrowLineBottom: {
        backgroundColor: '#FFF',
        width: 4,
        height: 15,
        transform: [{rotate: '45deg'}],
        position: 'absolute',
        marginTop: 8
    },
})