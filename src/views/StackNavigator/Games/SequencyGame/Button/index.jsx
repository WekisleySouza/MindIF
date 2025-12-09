import React from "react"
import { Image, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"

import indraImg from '../../icons/indra.png'
import ganeshaImg from '../../icons/ganesha.png'
import templeImg from '../../icons/temple.png'
import chakraImg from '../../icons/chakra.png'
import levitationImg from '../../icons/levitation.png'
import buddhaImg from '../../icons/buddha.png'
import indraBImg from '../../icons/indraB.png'
import ganeshaBImg from '../../icons/ganeshaB.png'
import templeBImg from '../../icons/templeB.png'
import chakraBImg from '../../icons/chakraB.png'
import levitationBImg from '../../icons/levitationB.png'
import buddhaBImg from '../../icons/buddhaB.png'

export default props => {
    let icons = [
        indraImg, ganeshaImg, templeImg, chakraImg, levitationImg,
        buddhaImg, indraBImg, ganeshaBImg, templeBImg, chakraBImg,
        levitationBImg, buddhaBImg
    ]
    let borderColor= props.selected ? '#30F2F2' : 'white'

    return (
        props.isTouchable
        ? (
            <TouchableOpacity onPress={ _ => props.func(props.id)}>
                <View style={[styles.container, {borderColor}]}>
                    {
                        props.selected
                        ? <Image source={icons[props.id]} style={styles.image}/>
                        : <Image source={icons[props.id + 6]} style={styles.image}/>
                    }
                </View>
            </TouchableOpacity>
        )
        : (
            <View style={[styles.container, {borderColor}]}>
                {
                    props.selected
                    ? <Image source={icons[props.id]} style={styles.image}/>
                    : <Image source={icons[props.id + 6]} style={styles.image}/>
                }
            </View>
        )
    )
}