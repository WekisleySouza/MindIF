import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    topView: {
        flex: 3,
    },
    imageView: {
        flex: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chargingView: {
        flex: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomView: {
        flex: 3,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomViewTextContainer: {
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomViewText: {
        color: '#30F2F2',
        fontSize: 15,
        fontWeight: '600',
    },
})