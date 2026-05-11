import jwt from "jsonwebtoken";
import { NextResponse,NextRequest } from "next/server";
export async function POST(req: NextRequest) {
    const { username, password } = await req.json();
    const userId = 1;
    console.log(`User ${username} signed in with password ${password}`);
    const token = jwt.sign({userId}, "SECRET");
    console.log(`token generated: ${token}`);
    return NextResponse.json({ token });
}