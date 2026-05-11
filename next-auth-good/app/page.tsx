import { getServerSession } from "next-auth";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
export default async function RealHome() {
  const session = await getUser();
  return <div>
    {JSON.stringify(session)}
  </div>
}
async function getUser(){
  const session = await getServerSession();
  return session;
}