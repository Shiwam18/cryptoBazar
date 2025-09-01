export function encryptRequest(reqData :any){
    return btoa(btoa(btoa(btoa(JSON.stringify(reqData)))));
}

export function decryptRequest(accessKey :string){
    
    let decData = atob(atob(atob(atob(accessKey))));
    
    
    var decDataInJson = JSON.parse(JSON.stringify(decData)); 
    return JSON.parse(decDataInJson);
}