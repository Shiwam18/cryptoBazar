"use server"
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const sendData = async ({ formData }: { formData: any }) => {
const id=formData.get("id")
  if(id){
    console.log(formData.get("id"), "this is formid")
    try {
      const updateFormResponse = await prisma.form_addnew_cryptoasset.update({
        where: {
          id: typeof(id) == "string"? parseInt(id):id
        },
        data: {
          id: parseInt(formData?.get("id")) as number,
          user_id: formData.get("user_id") as string,
          add_cryptoasset: formData.get("add_cryptoasset") as string | null,
          email: formData.get("email") as string,
          subject_field: formData.get("subject_field") as string | null,
          relationship_with_project: formData.get("relationship_with_project") as string,
          launch_date: new Date(formData.get("launch_date") as string),
          project_name: formData.get("project_name") as string,
          project_symbol: formData.get("project_symbol") as string,
          description: formData.get("description") as string,
          detailed_description: formData.get("detailed_description") as string,
          platform: formData.get("platform") as string,
          chain_fork: formData.get("chain_fork") as string,
          investors: formData.get("investors") as string,
          media_coverage: formData.get("media_coverage") as string | null,
          traction: formData.get("traction") as string,
          country_origin: formData.get("country_origin") as string,
          logo_link: formData.get("logo_link") as string,
          website1: formData.get("website1") as string,
          website2: formData.get("website2") as string | null,
          annex_a: formData.get("annex_a") as string,
          emission: formData.get("emission") as string | null,
          platform_of_contract_address1: formData.get("platform_of_contract_address1") as string,
          contract_address1: formData.get("contract_address1") as string,
          number_of_decimals: formData.get("number_of_decimals") ? parseInt(formData.get("number_of_decimals") as string, 10) : null,
          block_explorer: formData.get("block_explorer") as string | null,
          block_explorers: formData.get("block_explorers") as string | null,
          source_code: formData.get("source_code") as string | null,
          whitepaper: formData.get("whitepaper") as string | null,
          announcement: formData.get("announcement") as string | null,
          message_board1: formData.get("message_board1") as string | null,
          message_boards: formData.get("message_boards") as string | null,
          twitter: formData.get("twitter") as string,
          reddit: formData.get("reddit") as string | null,
          facebook: formData.get("facebook") as string | null,
          video_channel: formData.get("video_channel") as string | null,
          chat1: formData.get("chat1") as string,
          chats: formData.get("chats") as string | null,
          linkedin: formData.get("linkedin") as string | null,
          mobile_app1: formData.get("mobile_app1") as string | null,
          mobile_apps: formData.get("mobile_apps") as string | null,
          circulating_supply: parseInt(formData.get("circulating_supply") as string, 10),
          total_supply: formData.get("total_supply") ? parseInt(formData.get("total_supply") as string, 10) : null,
          max_supply: parseInt(formData.get("max_supply") as string, 10),
          ICO_start_date: formData.get("ICO_start_date") ? new Date(formData.get("ICO_start_date") as string) : null,
          ICO_end_date: formData.get("ICO_end_date") ? new Date(formData.get("ICO_end_date") as string) : null,
          launch_price: formData.get("launch_price") ? parseInt(formData.get("launch_price") as string, 10) : null,
          api_endpoint_ts: formData.get("api_endpoint_ts") as string | null,
          api_endpoint_cs: formData.get("api_endpoint_cs") as string | null,
          list_of_cbc: formData.get("list_of_cbc") as string | null,
          dofollow_linkbacks: formData.get("dofollow_linkbacks") as string | null,
          integrate_bot: formData.get("integrate_bot") as string | null,
          interest_in_cbc_community: formData.get("interest_in_cbc_community") as string | null,
          cbc_dexscan_socials: formData.get("cbc_dexscan_socials") as string | null,
          proofs: formData.get("proofs") as string,
          status: 'PENDING',
        }
      })
      console.log("form updated succesfully", updateFormResponse);
      return({status:200, message:"form Updation successfull"})
    } catch (error) {
      console.log(error,"error in updation")
      return({status:500, message:`error in updation of formdata with formid: ${formData.id}`})
    }
  }
  else{
    try {
      const newFormData = await prisma.form_addnew_cryptoasset.create({
        data: {
          user_id: formData.get("user_id") as string,
          add_cryptoasset: formData.get("add_cryptoasset") as string | null,
          email: formData.get("email") as string,
          subject_field: formData.get("subject_field") as string | null,
          relationship_with_project: formData.get("relationship_with_project") as string,
          launch_date: new Date(formData.get("launch_date") as string),
          project_name: formData.get("project_name") as string,
          project_symbol: formData.get("project_symbol") as string,
          description: formData.get("description") as string,
          detailed_description: formData.get("detailed_description") as string,
          platform: formData.get("platform") as string,
          chain_fork: formData.get("chain_fork") as string,
          investors: formData.get("investors") as string,
          media_coverage: formData.get("media_coverage") as string | null,
          traction: formData.get("traction") as string,
          country_origin: formData.get("country_origin") as string,
          logo_link: formData.get("logo_link") as string,
          website1: formData.get("website1") as string,
          website2: formData.get("website2") as string | null,
          annex_a: formData.get("annex_a") as string,
          emission: formData.get("emission") as string | null,
          platform_of_contract_address1: formData.get("platform_of_contract_address1") as string,
          contract_address1: formData.get("contract_address1") as string,
          number_of_decimals: formData.get("number_of_decimals") ? parseInt(formData.get("number_of_decimals") as string, 10) : null,
          block_explorer: formData.get("block_explorer") as string | null,
          block_explorers: formData.get("block_explorers") as string | null,
          source_code: formData.get("source_code") as string | null,
          whitepaper: formData.get("whitepaper") as string | null,
          announcement: formData.get("announcement") as string | null,
          message_board1: formData.get("message_board1") as string | null,
          message_boards: formData.get("message_boards") as string | null,
          twitter: formData.get("twitter") as string,
          reddit: formData.get("reddit") as string | null,
          facebook: formData.get("facebook") as string | null,
          video_channel: formData.get("video_channel") as string | null,
          chat1: formData.get("chat1") as string,
          chats: formData.get("chats") as string | null,
          linkedin: formData.get("linkedin") as string | null,
          mobile_app1: formData.get("mobile_app1") as string | null,
          mobile_apps: formData.get("mobile_apps") as string | null,
          circulating_supply: parseInt(formData.get("circulating_supply") as string, 10),
          total_supply: formData.get("total_supply") ? parseInt(formData.get("total_supply") as string, 10) : null,
          max_supply: parseInt(formData.get("max_supply") as string, 10),
          ICO_start_date: formData.get("ICO_start_date") ? new Date(formData.get("ICO_start_date") as string) : null,
          ICO_end_date: formData.get("ICO_end_date") ? new Date(formData.get("ICO_end_date") as string) : null,
          launch_price: formData.get("launch_price") ? parseInt(formData.get("launch_price") as string, 10) : null,
          api_endpoint_ts: formData.get("api_endpoint_ts") as string | null,
          api_endpoint_cs: formData.get("api_endpoint_cs") as string | null,
          list_of_cbc: formData.get("list_of_cbc") as string | null,
          dofollow_linkbacks: formData.get("dofollow_linkbacks") as string | null,
          integrate_bot: formData.get("integrate_bot") as string | null,
          interest_in_cbc_community: formData.get("interest_in_cbc_community") as string | null,
          cbc_dexscan_socials: formData.get("cbc_dexscan_socials") as string | null,
          proofs: formData.get("proofs") as string,
          status: 'PENDING',
        },
      });
      console.log('Form data successfully sent', newFormData);
      return ({status:200, message:"form data insertion successful"})
    } catch (error) {
      console.error('Error sending form data', error);
      return({status:500, message:"error in sending formData"})
    }
  }
};
