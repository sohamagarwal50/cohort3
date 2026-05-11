import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma/client/client";

const prisma = new PrismaClient({});
interface UpdateParams {
    username: string;
    password: string;
}
export async function POST(req : NextRequest){
    const data = await req.json();
    console.log(data);
    const username = data.username
    const password = data.password
    const response = await prisma.user2.create({data : {username,password }})
    return NextResponse.json({
        message : "Received"
    })
}