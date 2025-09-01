import { writeFile } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import { join } from "path";

export async function POST(request:NextRequest){
  const data = await request.formData();
  const file: File | null = data.get('file') as unknown as File;

  if(!file){
    return NextResponse.json({status:500, message:"No file present" })
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  try {
    const path = join(__dirname, file.name);
    await writeFile(path, buffer);
    console.log(`open ${path} to see uploaded file`)
    
    return NextResponse.json({status:200, message:'file insertion success'})
  } catch (error) {
    // console.log(error, "error in uploading files")
    return NextResponse.json({status:501, message:error})
  }
}