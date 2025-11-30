import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center text-center px-6 py-28">
      {/* Heading */}
      <h1 className="max-w-4xl text-4xl md:text-6xl font-extrabold leading-tight text-gray-700">
        Empower{" "}
        <span className="text-[#5d0ccf]">Ideas with</span><br />
        Intelligent Agents. No <br />
        Code, Just Pure AI.
      </h1>

      {/* Subtitle */}
      <p className="max-w-xl mt-6 text-gray-500 text-lg">
        Design agents that understand, think, and take action for you.
        From chatbots to task automators — build smarter, faster, easier.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-10">
        <Link href={'/dashboard'}> 
        <Button className="bg-[#5d0ccf] hover:bg-[#5409bd] px-6">
          Explore Now
        </Button>
        </Link>
        <Button variant="outline" className="px-6">
          Contact Support
        </Button>
      </div>
    </section>
  );
}
