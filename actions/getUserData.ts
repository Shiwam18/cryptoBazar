"use server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient();

export default async function getUserData(email:string|null|undefined) {
    if(!email || email.length==0) return({status:401, message:"User Unauthenticated or email is null or undefined", data:""})
    try {
        const response = await prisma.user.findUnique({
            where: {
                email: email,
            }
        })
        // console.log(response, "printing the get user data");
        return ({status:200, message:"userdata fetched succesfully", data:response})
    } catch (error) {
        console.log(error);
        return ({status:400, message:"userdata fetching unsuccesfull", data:""})
    }
}

