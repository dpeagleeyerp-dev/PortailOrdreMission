import Image from "next/image";

export default function HubHeader() {
  return (
    <header className="flex flex-col items-center justify-center py-10">

      <Image
        src="/logo-nomad2.png"
        alt=""
        width={550}
        height={220}
        priority
      />

      <h1 className="mt-5 text-5xl font-bold tracking-wide text-[#000091]">
        
      </h1>

      <p className="mt-3 max-w-2xl text-center text-lg text-slate-600">
       
      </p>

      <span className="mt-5 rounded-full bg-blue-50 px-5 py-2 text-sm font-medium text-[#000091]">
        Version Alpha • GIP FORMAVIE
      </span>

    </header>
  );
}