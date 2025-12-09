import React, { useEffect } from "react"
import { View, Text, ImageBackground, FlatList, TouchableOpacity, BackHandler } from "react-native"
import { styles } from "./styles";

import backgroundImg from '../../../images/background.jpeg'

export default props => {
    const games = [
        {
            id: 1,
            name: 'Jogo da sequência',
            screen: 'SequencyGame'
        },
        {
            id: 2,
            name: 'Jogo da Memória',
            screen: 'MemoryGame'
        },
    ]

    let backHandler = null;

    useEffect(() => {
        backHandler = BackHandler.addEventListener('hardwareBackPress', () => backAction())
    }, [])

    useEffect(() => {
        return () => {
            backHandler.remove()
        }
    }, [backHandler])

    backAction = () => {
        props.navigation.goBack()
        return true
    }

    gamesBox = (game, props) => {
        const position = game.id % 2 != 0 ? 'flex-start' : 'flex-end'
        return (
            <TouchableOpacity
                style={{flex: 1, alignItems: position}}
                onPress={() => props.navigation.navigate(game.screen)}
            >
                <View style={styles.gamesBox}>
                    <View style={styles.gamesBoxName}>
                        <Text style={styles.gamesBoxText}>{game.name}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <ImageBackground
            source={backgroundImg}
            resizeMode='cover'
            style={{
                width: '100%',
                height: '100%'
            }}
        >
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerContainerText}>Jogos</Text>
                </View>
                <View style={styles.listContainer}>
                    <FlatList
                        data={games}
                        renderItem={({item}) => gamesBox(item, props)}
                        key={item => item.id}
                        showsVerticalScrollIndicator={false}
                        style={styles.list}
                    />
                </View>
            </View>
        </ImageBackground>
    )
}