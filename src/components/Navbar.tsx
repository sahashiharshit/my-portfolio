import { Link } from "react-scroll";
export const Navbar = () => {
    const links = ['home', 'about', 'skills', 'projects', 'contact'];
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background/50 backdrop-blur-sm border-b border-border glass" >
            <nav className="max-w-6xl mx-auto flex justify-end items-center px-6 py-4">
                {/* <h1 className="text-lg font-semibold text-foreground">
                    Harshit <span className="text-primary">Sah</span>
                </h1> */}
                <div className="flex justify-center gap-8 text-sm font-bold md:text-base">
                    {links.map((section) => (
                        <Link
                            key={section}
                            to={section}
                            smooth={true}
                            duration={600}
                            offset={-70}
                            spy={true}
                            className="cursor-pointer text-black-300 hover:text-cyan-400 transition-colors capitalize">
                            {section}
                        </Link>
                    ))}
                </div>
            </nav>
        </header>

    );

}
