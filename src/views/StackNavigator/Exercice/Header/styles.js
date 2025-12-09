import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '16%',
        alignItems: 'center',
    },
    internContainer: {
        width: '90%',
        height: '100%',
        flexDirection: 'row',
        borderBottomColor: '#30F2F2',
        borderBottomWidth: 1,
    },
    arrowContainer: {
        flex: 2,
        justifyContent: 'center',
    },
    iconContainer: {
        flex: 3,
        paddingTop: '12%',
        alignItems: 'center',
    },
    titleContainer:{
        flex: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleText: {
        color: '#FFF',
        fontSize: 30,
    },
})