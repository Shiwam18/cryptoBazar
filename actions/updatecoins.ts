"use server"
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function updateCoins(id:any){
    try {
        const response = prisma.form_addnew_cryptoasset.update({
            where: {
                id: id,
            },
            data: {
                
            }
        })
    } catch (error) {
        console.log("cannot update with coin id: ", id, "and the error is: ", error);
        return({status:400, response:error});
    }
}