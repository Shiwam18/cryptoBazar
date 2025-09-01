"use server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient();

export  async function getFormdata(userId:string|null|undefined) {

    // console.log(`we are searching for against this email:, ${userId}`)

    if(!userId) return ({status:401, data:"No form Submitted"})
    
    try {
        const formData = await prisma.form_addnew_cryptoasset.findMany({
            where: {
                user_id:userId,
            }
        })
        // console.log(formData, "this is form data")
        return ({status:200, data:formData})
    } catch (error) {
        console.log(error, "this error in getUserdata")
        return ({status:400, data:`${error as Error } error in function getUserdata `})
    }

}

export async function getFormDataFormid(formid:number|null|undefined){
    // console.log(`we are searching against form id : ${formid}`)

    if(!formid) return ({status:401, data:"No form Submitted with this id"})

    try {
        const formData = await prisma.form_addnew_cryptoasset.findUnique({
            where: {
                id:formid,
            }
        })
        // console.log(formData, "this is form data using formid")
        return ({status:200, data:formData})
    } catch (error) {
        console.log(error, "this error in formdata with id: ", formid);
        return ({status:400, data:`${error as Error } error in function getUserdata `})
    }

}

export async function getNewCoins() {
    // console.log("we are in get new coins")
    try {
        const response = await prisma.form_addnew_cryptoasset.findMany({
            where:{
                status: "PENDING"
            }
        })
        return ({status:200, data:response})
    } catch (error) {
        console.log("cant fetch data due to error : ", error)
        return ({status:400, data:`${error as Error } error in function getNewCoins `})
    }
}