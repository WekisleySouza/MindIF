import { getDownloadURL, ref } from "@firebase/storage"
import { storage } from "../configs/firebaseconfig"
import { getStorage, uploadBytes } from "firebase/storage";

const downloadFile = async (fileName) => {
    return await getDownloadURL(ref(storage, fileName))
    .then(url => url)
    .catch(err => console.log('Erro: ', err))
}

const uploadFile = async (fileName, file) => {
    try {
        const storage = getStorage();
        const imageRef = ref(storage, fileName)

        // Converter o arquivo para blob
        const response = await fetch(file);
        const blob = await response.blob();
    
        await uploadBytes(imageRef, blob);
      } catch (error) {
        console.error('Erro ao fazer upload da imagem:', error);
      }
  
  };

const downloadImage = async fileName => await downloadFile(`images/${fileName}`)

const downloadSound = async fileName => await downloadFile(`sounds/${fileName}`)

const uploadImage = async (fileName, file) => await uploadFile(`images/${fileName}`, file)

export { downloadFile, downloadImage, uploadImage }