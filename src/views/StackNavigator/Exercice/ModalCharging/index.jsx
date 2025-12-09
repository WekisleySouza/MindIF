import React from 'react'
import { Modal, Text, View } from 'react-native'

import LoadingCharge from '../../../../components/LoadingCharge'
import { styles } from './styles'

export default props => {

    return(
        <Modal
            transparent={true}
            visible={props.isVisible}
            onRequestClose={props.onCancel}
            animationType='fade'
        >
            <View style={styles.container}>
                <View>
                    <LoadingCharge/>
                </View>
                <View>
                    <Text style={styles.chargingText}>Carregando</Text>
                </View>
            </View>
        </Modal>
    )
}