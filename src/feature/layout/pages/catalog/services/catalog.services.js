import axios from "axios"


export const CatalogServices = {

    async getAllDataCatalog(){
        const response = await axios.get('http://localhost:3030/users/')
        return response.data
    },

    async getDataUserById(){

    }


}