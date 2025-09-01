"use server"

import axios from "axios"

export const getToken = async () => {
    const api_url = `${process.env.API_URL}/auth/token`
    const username = process.env.API_USER!
    const passkey = process.env.API_PASSKEY!
    try {
        const payload = {
            username: username,
            password: passkey
        }
        const token = await axios.post(api_url, {...payload}, { headers: { "Content-Type": "application/x-www-form-urlencoded" } })

        // console.log(token,"The api token")

        return (token.data?.access_token||null)

    } catch (error) {
        console.log("The error in the getToken : ", error);
        return null;
    }
}