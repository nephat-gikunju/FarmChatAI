import Link from "next/link";
export default function Navbar() {
    return (
        <nav className="fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md px-6 py-4 md:px-12">
            <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                <span className="text-3xl drop-shadow-sm">🌿</span>
                <span className="text-2xl font-bold ">Farm Chat AI</span>
                
                </Link>

                <div className="flex items-center gap-8 md:gap-12">
                    <Link href="#features">
                    Features                    
                    </Link>
                    <Link href="#How it Works">
                    How it works
                    </Link>
                    <Link href="#Stories">
                    Stories                    
                    </Link>
                    <button  style={{ borderRadius: '15px' }} className="bg-green-700 px-4 py-1 border border-white rounded-lg">
                    Get Started Free
                    </button>


                </div>
                <div className="md:hidden">
                    <button className="text-2xl">
                        ☰
                    </button>
                </div>

            </div>



        </nav>
    )
}