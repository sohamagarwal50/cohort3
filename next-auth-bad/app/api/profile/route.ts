import jwt from "jsonwebtoken";
import { NextResponse,NextRequest } from "next/server";

export async function GET(req: NextRequest) {
    const headers = req.headers
    const authHeader = headers["Authorization"];
    const dec = jwt.decode(authHeader, "SECRET");
    return NextResponse.json({ picture : "images.url"  });
}