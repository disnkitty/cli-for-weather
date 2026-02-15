import https from 'https'
import axios from 'axios'
import {getKeyValue, TOKEN_DICTIONARY} from './storage.service.js' 

// 68020d870dd8fc3e4b99777ab9d1b357

 const getWeather = async (city) => {
        const token = process.env.TOKEN ?? await  getKeyValue(TOKEN_DICTIONARY.token)
        if(!token){
            throw new Error('Не задан ключ API, задайте его через команду -t [API_KEY]')
        }
        const { data } = await axios.get ('https://api.openweathermap.org/data/2.5/weather', {
            params:{
                q: city,
                appid: token,
                lang: 'ru',
                units: 'metric',
            }
              
        })
     
       return data
   
      
        
        
        // const url = new URL('https://api.openweathermap.org/data/2.5/weather')
        // url.searchParams.append('q', city)
        // url.searchParams.append('appid', token)
        // url.searchParams.append('language', 'ru')
        // url.searchParams.append('units', 'metric')

        // https.get(url, (response) =>{
        //     let res = ''
        //     response.on('data', (chunk) => {
        //         res += chunk;
        //     })
        //     response.on('end', () => {
        //         console.log(res);   
        //     })

        // })

    }
export{getWeather}
