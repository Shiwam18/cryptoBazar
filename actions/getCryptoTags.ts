"use server"
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getCryptoTags= async () => {
    const tags = await prisma.crypto_tags.findMany();
    return tags;
}
