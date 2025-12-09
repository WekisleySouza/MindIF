import React, { useEffect, useState } from "react"
import { View, Text, ImageBackground, FlatList, BackHandler } from "react-native"
import { useDispatch, useSelector } from "react-redux"

import { getTopUsers, verifyRankingNameOfUser } from "../../../functions/firebase"
import PopupMessageOC from "../../../components/PopupMessageOC"
import { updateRankingName, saveUserState, uploadUserData } from "../../../Redux/userStateSlice"
import { waitTime } from "../../../functions/auxFunctions"

import backgroundImg from '../../../images/background.jpeg'
import { styles } from "./styles"

export default props => {
    const user = useSelector(state => state.userState);
    const dispatch = useDispatch();

    const [ranking, setRanking] = useState([])
    const [rankingName, setRankingName] = useState([])
    const [popupMsg, setPopupMsg] = useState('Escolha um nome para aparecer no ranking.')
    const [showPopup, setShowPopup] = useState(false)

    const getRanking = async () => {
        const topUsers = await getTopUsers()
        let topUsersVerified = []
        for(let currentUser of topUsers){
            let newUser = currentUser
            if(currentUser.id == user.userId && currentUser.pontuation < user.pontuation){
                newUser = { ...currentUser, pontuation: user.pontuation}
            }
            topUsersVerified.push(newUser)
        }
        topUsersVerified.sort((a, b) => b.pontuation - a.pontuation)
        setRanking(topUsersVerified)
    }

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', backAction)
        if(!user.rankingName){
            setShowPopup(true)
        } else {
            getRanking()
        }

        return () => {
            BackHandler.removeEventListener('hardwareBackPress', backAction)
        }
    }, [])

    const onSetRankingName = async () => {
        await verifyRankingNameOfUser(rankingName)
        .then(async value => {
            if(value){
                setPopupMsg('Bom nome!!')
                dispatch(updateRankingName(rankingName))
                dispatch(saveUserState())
                dispatch(uploadUserData())
                await waitTime(1000)
                getRanking()
                setShowPopup(false)
            } else if (rankingName == ''){
                setPopupMsg('Este nome é inválido! Pode tentar outro?')
            } else {
                setPopupMsg('Este nome já está em uso! Pode tentar outro?')
            }
        })
    }

    backAction = () => {
        props.navigation.goBack()
        return true
    }
    
    userBox = user => {
        return (
        <View style={styles.userBox}>
            <View style={styles.userBoxName}>
                <Text style={styles.userBoxText}>{user.name}</Text>
            </View>
            <View style={styles.userBoxPontuation}>
                <Text style={styles.userBoxText}>{user.pontuation}</Text>
            </View>
        </View>
    )}

    return (
        <ImageBackground
            source={backgroundImg}
            resizeMode='cover'
            style={{
                width: '100%',
                height: '100%'
            }}
        >   
            {
                showPopup
                ?   <PopupMessageOC 
                        msg={popupMsg}
                        onChangeText={text => setRankingName(text)}
                        onConfirm={onSetRankingName}
                        onCancel={() => setShowPopup(false)}
                    />
                :   <View style={styles.container}>
                        <View style={styles.headerContainer}>
                            <Text style={styles.headerContainerText}>Top 10</Text>
                        </View>
                        <View style={styles.listContainer}>
                            {ranking
                            ?   <FlatList
                                    data={ranking}
                                    renderItem={({item}) => userBox(item)}
                                    key={item => item.id}
                                    showsVerticalScrollIndicator={false}
                                    style={styles.list}
                                />
                            :   <Text style={styles.notDisponibleMsg} >
                                    Ranking indisponível no momento, tente novamente mais tarde!
                                </Text>
                            }
                        </View>
                    </View>
            }
        </ImageBackground>
    )
}