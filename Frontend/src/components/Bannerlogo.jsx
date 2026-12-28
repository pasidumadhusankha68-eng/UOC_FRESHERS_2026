import Navlogo from '../assets/nav-logo.png';

export default function Bannerlogo() {
    return (
        <div className="flex items-center gap-1 sm:gap-3  p-3 text-white lg:pl-10 cursor-pointer">
            <img src={Navlogo} alt="" className="h-auto w-10 shrink-0 md:w-16 lg:w-20" />

            <div className='hidden lg:flex flex-col'>
                <h1 className="-ml-[0.055em] text-3xl font-bold leading-none tracking-widest md:text-5xl md:font-extrabold">UOC</h1>
                <h1 className="text-xs font-medium leading-none tracking-[.13em] md:text-sm md:font-bold md:tracking-[0.44em]">FRESHERS</h1>
            </div>

            <div className="h-10 w-[1px] sm:w-[1px] shrink-0 bg-white md:h-16 mt-0 md:mt-2 hidden md:flex"></div>

            <div className="mt-0 md:mt-2 hidden md:flex flex-col">
                <h1 className="text-[22px] font-bold sm:font-extrabold leading-[22px] md:text-3xl md:leading-8">20</h1>
                <h1 className="text-amber-400 text-[22px] font-bold sm:font-extrabold leading-[22px] md:text-3xl md:leading-8">26</h1>
            </div>
        </div>
    );
}