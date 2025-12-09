import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
    },
    yAxisContainer: {
        height: '100%',
        width: 25,
        borderRightWidth: 1,
        borderRightColor: '#30F2F2',
        paddingRight: 8,
        flexDirection: 'column',
    },
    textYAxisContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textYAxis: {
        color: '#FFF',
    },
    xAxisContainer: {
        height: 25,
        width: '100%',
        flexDirection: 'row',
        paddingTop: 8,
    },
    textXWeekAxisContainer: {
        flex: 1,
    },
    textXNumbersAxisContainer: {
        flex: 9,
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: '#30F2F2',
    },
    textXAxisContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textXAxis: {
        color: '#FFF',
        fontSize: 12,
    },
    centerContainer: {
        height: '80%',
        width: '100%',
        flexDirection: 'row',
    },
    linesContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.3)',
        paddingTop: 19,
    },
    lines: {
        height: 1,
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.3)',
        paddingTop: 21,
    },
    columnsContainer: {
        position: 'absolute',
        height: '100%',
        width: '100%',
        flexDirection: 'row',
    },
    columns: {
        width: '8%',
        height: '100%',
        justifyContent: 'flex-end',
        marginRight: '6%',
    }
})