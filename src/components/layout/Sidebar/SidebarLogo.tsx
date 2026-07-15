import Image from "next/image";

export default function SidebarLogo() {
    return (
        <div className="mb-10 flex flex-col items-center">

            <Image
                src="/logo-nomad2.svg"
                alt="NOMAD"
                width={120}
                height={120}
                priority
            />

        </div>
    );
}