import axios from 'axios'

export const http = axios.create({
    baseURL: 'http://localhost:8080',
    withCredentials: true
})

export const fetcher = async (url) => {
    try {
        const { data } = await http.get(url)
        return data
    }
    catch (err) {
        return err.response ? err.response.data.message : err.message
    }
}