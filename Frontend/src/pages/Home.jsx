import { useState, useEffect } from "react";
import logo from '../assets/logo.png';
import Navbar from '../components/Navbar';

export default function Home() {
    return (
        <div className="min-h-screen w-full flex flex-col bg-black/90">
            <div className="">
                <Navbar />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-8 lg:flex-row lg:gap-0">

                {/* Logo */}
                <div className="flex w-full flex-col items-center justify-center lg:w-1/2">
                    <img src={logo} alt="" className="h-auto w-1/2 max-w-full opacity-5 md:w-1/3 lg:ml-10 lg:mr-5 lg:w-3/5" />
                </div>

                {/* Banner */}
                <div className="flex w-full flex-row items-center justify-center gap-[0.12em] p-4 text-[20vw] text-white  lg:w-1/2 lg:justify-start lg:p-8 lg:text-[10.417vw]">
                    <div>
                        <h1 className="-ml-[0.055em] text-[1.1em] font-extrabold leading-none tracking-widest">UOC</h1>
                        <h1 className="text-[0.26em] font-bold leading-none tracking-[0.646em]">FRESHERS</h1>
                    </div>

                    <div className="mt-[0.2em] h-[1.2em] w-[0.02em] bg-white"></div>

                    <div className="mt-[0.12em]">
                        <h1 className="text-[0.75em] font-extrabold leading-[0.867em]">20</h1>
                        <h1 className="text-[0.75em] font-extrabold leading-[0.867em]">26</h1>
                    </div>
                </div>

            </div>
        </div>
    );
}