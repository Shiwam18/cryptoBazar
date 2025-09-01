"use server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient();

export const getHasingAlgo =  async () => {
    try {
        const algorithms = await prisma.hashing_algorithm.findMany();
        return algorithms;
    } catch (error) {
        console.log(error, "Error in getting data from db")
    }
}