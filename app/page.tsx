import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
  //  <div>
  //   <h2>Subscribe to Game</h2>
  //   <Button>Subscribe</Button>
  //   <UserButton/>
  //  </div>
   <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
    </main>
  );
}
