import { useState, useEffect } from "react";
import { motion } from 'motion/react';
import logo from '../assets/logo.png';
import Navbar from '../components/Navbar';

export default function Home() {
    return (
        <div className="min-h-screen w-full flex flex-col 
        bg-black/90 bg-[radial-gradient(circle_at_50%_100%,#f59e0b33_0%,transparent_60%)]
        ">
            <div className="">
                <Navbar />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-8 lg:flex-row lg:gap-0">

                {/* Logo */}
                
                <div className="flex w-full flex-col items-center justify-center lg:w-1/2">
                    <img src={logo} alt="" className="h-auto w-60 max-w-full md:w-1/3 lg:ml-10 lg:mr-5 lg:w-3/5 opacity-5 -mt-15 md:-mt-0 mb-5 md:mb-0" />
                </div>

                {/* Banner */}
                <div className="flex w-full flex-row items-center justify-center p-4 text-[20vw] text-white lg:w-1/2 lg:justify-start lg:p-8 lg:text-[10.417vw] drop-shadow-[0_10px_15px_rgb(0_0_0/0.7)]">

                    
                    <div className="relative flex items-center gap-[0.12em]">

                        <div className="pb-4">
                            <div className="pr-[0.2em]">
                                <p className="sr-only">Welcome to</p>
                                <div aria-hidden="true" className="flex justify-between text-[length:max(8px,0.08em)] text-amber-100">
                                    {"WELCOME TO".split("").map((letter, index) => (
                                        <span key={index}>{letter === " " ? "\u00A0" : letter}</span>
                                    ))}
                                </div>
                            </div>
                            <h1 className="-ml-[0.055em] text-[1.1em] font-extrabold leading-none tracking-widest animate-fade-up">UOC</h1>
                            <h1 className="text-[0.26em] font-bold leading-none tracking-[0.646em] animate-fade-up">FRESHERS</h1>
                        </div>

                        <div className="mt-[0.2em] h-[1.2em] w-[0.02em] bg-white"></div>

                        <div className="mt-[0.12em]">
                            <h1 className="text-[0.75em] font-extrabold leading-[0.867em] animate-fade-up">20</h1>
                            <h1 className="text-amber-400 text-[0.75em] font-extrabold leading-[0.867em] animate-fade-up">26</h1>
                        </div>

                        <div className="absolute left-0 top-full mt-0 md:mt-4 flex w-full justify-between text-[10px] md:text-[16px] whitespace-nowrap tracking-widest font-bold text-slate-300">
                            <p>11 Faculties</p>
                            <p>12+ Sports</p>
                            <p>1 Championship</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}