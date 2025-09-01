"use server"

import { prisma } from "@/utils/prima"

export default async function mostSearchedCoins() {
    try {
        const response = await prisma.searchedCoins.findMany({
            orderBy:{
                search_freq: "desc"
            },
            take:5,
            
        })
        return {status:200, response:response}
    } catch (error) {
        return {status:500, response:"Internal server error in getting mostSearchedCoins function "}
    }
}