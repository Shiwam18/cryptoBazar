"use server"

import { prisma } from "@/utils/prima"

export default async function addSerachedQuery(coinId:string) {
    const date = new Date().getTime().toString();
    try {
        const response = await prisma.searchedCoins.upsert({
            where:{
                name: coinId
            },
            update:{
                search_freq: { increment: 1 },
                updated_at: date,
            },
            create:{
                name:coinId,
                search_freq: 1,
                created_at: date,
                updated_at: date,
            }
        })
        return {status:200, response:"Serach result added"}
    } catch (error) {
        return {status:500, response:"Failed to add/update search"}   
    }
}  

