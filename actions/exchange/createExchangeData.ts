"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const createNewExchange = async (formData: any) => {
    
    
    try {
        const response = await prisma.form_addnew_exchange.create({
            data: {
                subject_field: formData.get("subject_field") || null,
                relationship_with_project: formData.get("relationship_with_project"),
                launch_date: formData.get("launch_date"),
                project_name: formData.get("project_name"),
                previous_names: formData.get("previous_names") || null,
                other_exchanches_affiliation: formData.get("other_exchanches_affiliation") || null,
                shared_liquidity: formData.get("shared_liquidity") || null,
                project_description: formData.get("project_description"),
                Media_coverage: formData.get("Media_coverage") || null,
                unique_features: formData.get("unique_features"),
                API_documentation: formData.get("API_documentation"),
                factory_contract: formData.get("factory_contract") || null,
                chain_integration: formData.get("chain_integration") ?? false,
                platform_of_contract_address1: formData.get("platform_of_contract_address1"),
                API_endpoints: formData.get("API_endpoints"),
                trading_pairs: formData.get("trading_pairs") || null,
                trading_vol_OR_liquidity: formData.get("trading_vol_OR_liquidity"),
                traction: formData.get("traction"),
                community_engangement: formData.get("community_engangement"),
                investors: formData.get("investors"),
                regulation_OR_licence: formData.get("regulation_OR_licence") || null,
                Terms_of_service_url: formData.get("Terms_of_service_url") || null,
                geographical_focus: formData.get("geographical_focus"),
                office_location: formData.get("office_location") || null,
                country: formData.get("country"),
                fiat_deposits: formData.get("fiat_deposits"),
                fiat_widthdraws: formData.get("fiat_widthdraws"),
                cybersecurity_measures: formData.get("cybersecurity_measures"),
                Features: formData.get("Features"),
                KYC: formData.get("KYC"),
                trading_incentives: formData.get("trading_incentives"),
                website_url: formData.get("website_url"),
                logo_link: formData.get("logo_link"),
                trading_fee_structure: formData.get("trading_fee_structure"),
                deposit_or_withdrawal_fee: formData.get("deposit_or_withdrawal_fee"),
                system_status_url: formData.get("system_status_url") || null,
                proof_of_reserves: formData.get("proof_of_reserves") || null,
                email: formData.get("email"),
                twitter: formData.get("twitter"),
                chat1: formData.get("chat1"),
                chat2: formData.get("chat2") || null,
                mobile_app_url: formData.get("mobile_app_url") || null,
                mobile_app_url2: formData.get("mobile_app_url2") || null,
                message_board1: formData.get("message_board1") || null,
                message_board2: formData.get("message_board2") || null,
                linkedin: formData.get("linkedin") || null,
                dofollow_linkbacks: formData.get("dofollow_linkbacks") || null,
                integrate_bot: formData.get("integrate_bot") || null,
                cmc_priority: formData.get("cmc_priority") ?? false,
                invoice_details_email: formData.get("invoice_details_email"),
                invoice_details_state: formData.get("invoice_details_state"),
                supporting_docs: formData.get("supporting_docs"),
                created_at: new Date().getTime.toString(),
                updated_at: new Date().getTime.toString(),
                user_email_address: formData.get("user_email_address"),
            },
        });

        console.log("Record created successfully:", response);
        return {response, status:200}
    } catch (error) {
        console.error("Error creating exchange record:", error);
        return {error, status:400}
    }
};

export default createNewExchange;
