import Link from "next/link";
export default function Navbar() {
    return (
        <nav className="fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md px-6 py-4 md:px-12">
            <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                <span className="text-3xl">🌿</span>
                <span className="text-2xl font-bold ">Farm Chat AI</span>
                
                </Link>

                <Link href="/">
                <span className="text-3xl">Features</span>
                </Link>

            </div>


        </nav>
    )
}