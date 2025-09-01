"use server"

import { PrismaClient } from "@prisma/client"

const prisma  = new PrismaClient();
export const getSubscribers = async(Email:string)=>{
    try {
        const response = await prisma.email_subscribed.findFirst({
            where:{
                email:Email
            }
        });
        return {status:200, res:true}
    } catch (error) {
        console.log(error,"the error in the getSubscribers")
        return {status:400, res:false}
    }
}
export const addNewSubscribers = async(Email:string)=>{
    try {
        const checkExistingEmail = await getSubscribers(Email);
        if(checkExistingEmail?.res) return {status:401, res:"Email already exists!"}
        const response = await prisma.email_subscribed.create({
            data:{
                email:Email
            }
        });
        return {status:200, res:"You have been added to our Subscription List"}
    } catch (error) {
        console.log(error,"The error in addNewSubscribers");
        return {status:400, res:"some error in addNewSubscribers!"}
    }
}