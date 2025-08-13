//import Image from "next/image";
import Link from "next/link";

export default function Home() {
 return (
  <section className="bg-black text-white rounded p-10 w-4/5 flex flex-col justify-center items-center  mx-auto font-bold drop-shadow-lg mb-10 gap-10 ext-4xl h-screen">
      <h1 className="text-6xl">let's start authentication with kinde</h1>

      <p className="text-2xl">Configure your app</p>
      <Link href="https://kinde.com/docs/sdks/nextjs-sdk" target="_blank" className="text-2xl bg-gray-100 text-black px-4 py-2 rounded">Go to Docs</Link>
      
      
  </section>
 )
}
