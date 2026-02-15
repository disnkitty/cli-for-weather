#!/usr/bin/env node
import {getArgs} from './helpers/args.js'
import {printError, printSuccess, printHelp, printWeather} from './services/log.service.js'
import { saveKeyValue, TOKEN_DICTIONARY, getKeyValue } from './services/storage.service.js';
import {getWeather} from './services/api.service.js'
import { log } from 'console';
//  node weather.js


const  saveToken = async (token ) => {
    if (!token || typeof token !== 'string' || token.trim().length === 0){
        printError('Не передан token')
        return
    }
    try{
        await saveKeyValue (TOKEN_DICTIONARY.token, token)
        printSuccess('Токен сохранен')
    }
    catch (e) {
        printError(e.message)
    }

}


const  saveCity = async (city ) => {
    if (!city || typeof city !== 'string' || city.trim().length === 0){
        printError('Не передан город')
        return
    }
    try{
        await saveKeyValue (TOKEN_DICTIONARY.city, city)
        printSuccess('Город сохранен')
    }
    catch (e) {
        printError(e.message)
    }

}

const getForcast = async () => {
    try{
        const city = process.env.CITY ?? await getKeyValue(TOKEN_DICTIONARY.city);
        const weather = await getWeather(city)
        printWeather(weather, '');
    } catch(e) {
        if(e?.response?.status == 404){
                printError('НЕВЕРНО УКАЗАН ГОРОД')
        } else if(e?.response?.status == 401){
             printError('НЕВЕРНО УКАЗАН ТОКЕН')
        }else{
             printError(e.message)

        }

    }
    
    
}


const initCLI = () => {
    const args = getArgs(process.argv);
    console.log(process.env);
    
    
    if (args.h) {
        return printHelp()
    }
    if (args.s) {
        return saveCity(args.s)
        
    }
    if (args.t) {
       return saveToken(args.t)
    }
       return getForcast()

};
initCLI()