import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({
    region: process.env.NEXT_PUBLIC_AWS_S3_REGION,
    credentials: {
        accessKeyId: process.env.NEXT_PUBLIC_AWS_S3_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.NEXT_PUBLIC_AWS_S3_SECRET_ACCESS_KEY || '',
    }
});

export async function POST(request:any) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ msg: "No file provided" }, { status: 400 });
        }

        const buffer = await file.arrayBuffer();
        const fileName = file.name;

        const params = {
            Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: buffer,
            ContentType: file.type,
        };

        const command = new PutObjectCommand(params);
        await s3Client.send(command);

        return NextResponse.json({ msg: "File uploaded successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ msg: error }, { status: 500 });
    }
}
