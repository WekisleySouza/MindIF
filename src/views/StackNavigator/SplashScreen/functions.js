import { setData } from "../../../functions/asyncStorage"
import { readData } from "../../../functions/firebase"

const getPhrases = async () => {
    return await readData('Frases').then(phrases => {
        let formatedPhrases = phrases.map(phrase => {
            return {
                id: phrase.id,
                author: phrase.autor_frase,
                name: phrase.titulo,
                phrase: phrase.frase
            }
        })
        setData("Phrases", formatedPhrases)
        return formatedPhrases
    })
    .catch(err => console.log(err))
}

const getPratices = () => {
    readData('Pratica').then(pratices => {
        let formatedPratices = pratices.map(pratice => {
            return {
                id: pratice.id,
                type: pratice.tipo_pratica,
                description: pratice.descricao_pratica,
                name: pratice.nome_pratica,
                initialTime: pratice.tempo_timer,
                soundLink: pratice.link_meditacao
            }
        })
        setData("Pratices", formatedPratices)
    })
    .catch(err => console.log(err))
}

export {
    getPhrases,
    getPratices
}