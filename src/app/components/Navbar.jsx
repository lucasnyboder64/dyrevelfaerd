"use client"

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogUdKnap from "./logud";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className='navbar'>
            <div className="logo_container">
                <Link href="/">
                    <Image
                        className="logo"
                        src="/content/logo.png"
                        width={48}
                        height={48}
                        alt="Picture of the author"
                    />
                </Link>
                <p>Foreningen for Dyrevelfærd</p>
            </div>

            <div className="links_container">
                <ul>
                    <li className={pathname === "/" ? "active" : ""}><Link href="/">Hjem</Link></li>
                    <li className={pathname === "/frivillig" ? "active" : ""}><Link href="/frivillig">Bliv frivillig</Link></li>
                    <li className={pathname.startsWith("/adopter") ? "active" : ""}>
                        <Link href="/adopter">Adopter et dyr</Link>
                    </li>
                    {pathname === "/admin" && (<li><LogUdKnap /></li>)}
                </ul>
            </div>
        </nav>
    )
}
