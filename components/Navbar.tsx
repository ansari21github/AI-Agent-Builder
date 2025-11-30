import { Button } from "@/components/ui/button";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-8 py-4 border-b">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image src={'/logo.svg'} alt='logo' width={35} height={35} />
        <span className="font-bold text-lg">Agentify</span>
      </div>

      {/* CTA */}
      <Link href={'/dashboard'}>
      <Button className="bg-[#5d0ccf] hover:bg-[#5409bd]">
        Get Started
      </Button>
      </Link>
      {/* <UserButton/> */}
    </header>
  );
}
// #5409bd
