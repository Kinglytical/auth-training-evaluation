import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  const user = await prisma.user.findMany();
  return (
    <div>
    {JSON.stringify(user)}
    </div>
  );
}
