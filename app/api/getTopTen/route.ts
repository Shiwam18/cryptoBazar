import { NextResponse } from "next/server";

const handler = async (req:Request) => {
    const getData =  async () => {
        try {
            const response = await fetch(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}&start=10`,
                {
                    method: 'GET',
                    headers: {
                        Accept: '*/*'
                    },
                }
            )
            const data = await response.json();
            // console.log(data, "the data after calling the fetch")
    
            return ({status:200,  message:data})
            
        } catch (error) {
            console.log(error)
            return ({status:400, message:`interbal sever error and the error is -> ${error}`})
            
        }
    }

    const response = await getData();
    return NextResponse.json(response.message, { status: response.status });
    
}
export {handler as GET, handler as POST}    