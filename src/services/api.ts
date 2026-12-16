// Ficha 7 - Comunicação Cliente/Servidor
import type { Hero } from "@/shared/Hero";

// A.2 - URL da API (VER URL indicado no Moodle)
export const BASE_URL = "https://dwdm-psw-heroes-api.onrender.com/api";

// A.3 - Código público enviado por email
export const PUBLIC_ID = "QA4DwNW6";
// A.4 - Código privado enviado por email (NÃO partilhar com ninguém!)
const PRIVATE_ID = process.env.NEXT_PUBLIC_PRIVATE_ID;

export type User = { publicId: string; numero: string };

const headers = {
    Accept: "application/json",
    "Content-Type": "application/json"
};
 
export const getUsers = async(): Promise<User[]> =>{
    const response = await fetch(`${BASE_URL}/users`, {method: "GET", headers});
    if(!response.ok){
        throw new Error(`Erro ao obter os utilizadores ${response.status}`)    
    }
    return response.json();
};
 
export const getHeroes = async (publicId: string = PUBLIC_ID): Promise<Hero[]> =>{
    const response = await fetch(`${BASE_URL}/users/${publicId}`, {method: "GET", headers});
    if(!response.ok){
        throw new Error(`Erro ao obter os top-heróis ${response.status}`)
    }
    return response.json();
}

export const updateHeroes = async(heroes: Hero[]): Promise<void> =>{
    const response = await fetch(`${BASE_URL}/users/${PRIVATE_ID}`, {
        method: "POST",
        headers,
        body: JSON.stringify(heroes)
    });
    if(!response.ok){
        throw new Error(`Erro ao obter os top-heróis ${response.status}`)    
    }
}
 
export const getTopHeroes = async (publicId: string = PUBLIC_ID): Promise<number[]> => {
    const response = await fetch(`${BASE_URL}/users/${publicId}/top`, {method: "GET", headers});
    if(!response.ok){
        throw new Error(`Erro ao obter o top ${response.status}`)
    }
    return response.json();
};

export const updateTopHeroes = async(top: number[]): Promise<void> =>{
    const response = await fetch(`${BASE_URL}/users/${PRIVATE_ID}/top`, {
        method: "POST",
        headers,
        body: JSON.stringify(top)
    });  
    if(!response.ok){
        throw new Error(`Erro ao obter os top-heróis ${response.status}`)    
    }
}