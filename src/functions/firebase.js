import { 
    collection,
    doc,
    orderBy,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    setDoc,
    getDoc,
    query,
    where
} from 'firebase/firestore/lite'

import { db } from '../configs/firebaseconfig'

async function readData(table){
    const colection = collection(db, table)
    const snapShot = await getDocs(colection)
    .catch(err => {
        console.log('Erro ao ler dados do firebase!')
    })
    const data = snapShot.docs.map(doc => {
        return {
            id: doc.id,
            ...doc.data()
        }
    })
    return data
}

async function readOneData(table, id){
    return await getDoc(doc(db, table, id)).then(doc => {
        return {
            id: doc.id,
            ...doc.data()
        }
    })
    .catch(err => console.log('Erro ao ler do firebase: ', err))
}

async function readOneDataFiltered(table, field, valueField){
    return await getDocs(query(collection(db, table), where(field, '==', valueField)))
    .then(query => query.docs.map(doc => {
        return {
            id: doc.id,
            ...doc.data()
        }
    }))
    .catch(err => {
        console.log('Erro ao ler um dado filtrado!')
    })
}

async function addDataWithId(table, data, id){
    await setDoc(doc(db, table, id), data)
    .catch(err => {
        console.log('Erro ao adicionar no firebase: ', err)
    })
}

async function addData(table, data){
    return await addDoc(collection(db, table), data)
    .then(doc => {
        return doc.id
    })
    .catch(err => {
        console.log('Erro ao adicionar no firebase: ', err)
    })
}

async function deleteData(table, id){
    await deleteDoc(doc(db, table, id))
    .then( _ => {
        console.log('Dados deletados!')
    })
    .catch(err => {
        console.log('Erro ao deletar: ', err)
    })
}

async function updateData(table, id, data){
    await updateDoc(doc(db, table, id), data)
    .then( _ => {
        console.log('Dados da tabela ' + table + ' atualizados!')
    })
    .catch(err => {
        console.log('Erro ao atualizar dados: ', err)
    })
}

async function readOnlineUserData(id){
    return await readOneData('Usuarios', id)
    .then(user => {
        console.log("Dados do usuario carregados da núvem!")
        return user
    })
    .catch(err => {
        console.log("Não foi possível carregar dados da núvem!")
    })
}

async function getTopUsers(){
    try {
        const usersCollection = collection(db, 'Usuarios')
        const q = query(usersCollection, orderBy('pontuacao', 'desc'))
        const querySnapshot = await getDocs(q);

        const topUsers = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })).reduce((users, user) => {
            if(users.length < 10){
                return user.nome_ranking != '' && !!user.nome_ranking && user.pontuacao != 0 && !!user.pontuacao
                ?   [
                        ...users,
                        {
                            id: user.id,
                            name: user.nome_ranking,
                            pontuation: user.pontuacao,
                        }
                    ]
                :   users
            }
        }, [])

        return topUsers
    } catch (error) {
        console.log('Falha ao obter ranking de usuários: ', error)
    }
}

async function verifyRankingNameOfUser(name){
    try {
        const usuariosCollection = collection(db, 'Usuarios');
        const q = query(usuariosCollection, where('nome_ranking', '==', name));
        const querySnapshot = await getDocs(q);
    
        return querySnapshot.empty

      } catch (error) {
        console.error('Erro ao verificar o nome:', error);
        throw error;
      }
}

export {
    readData,
    readOneData,
    addDataWithId,
    addData,
    deleteData,
    updateData,
    readOneDataFiltered,
    readOnlineUserData,
    getTopUsers,
    verifyRankingNameOfUser
}