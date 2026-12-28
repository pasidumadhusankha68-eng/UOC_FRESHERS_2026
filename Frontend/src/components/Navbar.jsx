import { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faFutbol, faCalendarDays, faSquarePollVertical, faTrophy, faBarsStaggered, faXmark } from '@fortawesome/free-solid-svg-icons';
import BannerLogo from './Bannerlogo';


 
const links = [
    { name: 'Home', icon: faHouse},
    { name: 'Sports', icon: faFutbol},
    { name: 'Schedule', icon: faCalendarDays},
    { name: 'Results', icon: faSquarePollVertical},
    { name: 'Leaderboard', icon: faTrophy},
];

export default function Navbar() {

    const [ isOpen, setIsOpen ] = useState(false);
    const [ activeLink, setActiveLink ] = useState('Home');

    return (
        <div className="min-h-10 lg:min-h-32 flex justify-between ">
            <div className="">
                <BannerLogo />
            </div>

            <div className="flex lg:mr-20">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle-menu"
                    className="relative z-50 p-4 text-xl text-white hover:text-amber-400 lg:hidden"
                >
                    <FontAwesomeIcon icon={isOpen ? faXmark : faBarsStaggered } />
                </button>
                <ul className="hidden lg:flex items-center text-white gap-20 font-bold lg:gap-6 xl:gap-11">
                    {links.map((link) => (
                        <li key={link.name}>
                           <a
                            href="#"
                            onClick={() => setActiveLink(link.name)}
                            className={`flex items-center gap-2  tracking-wider transition duration-300 hover:-translate-y-1 hover:text-amber-300 ${
                                activeLink === link.name ? ' text-amber-400 -translate-y-.5 pb-2' : 'border-transparent'
                            }`}
>
                                <FontAwesomeIcon icon={link.icon} />
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
                {isOpen && (
                    <ul className="fixed inset-0 z-40 bg-neutral-900 flex flex-col items-center justify-center gap-8 lg:hidden text-xl font-bold text-white">
                        {links.map((link) => (
                            <li key={link.name}>
                                <a href="#" className="flex items-center gap-2 tracking-wider hover:text-amber-300 active:text-amber-200" onClick={() => setIsOpen(false)}>
                                    <FontAwesomeIcon icon={link.icon} />
                                    {link.name}
                                </a>
                            </li>
                        ))} 
                    </ul>
                )}

            </div>
        </div>
    );
}