import { useState, useEffect } from "react";
import Navlogo from '../assets/nav-logo.png';

export default function Bannerlogo() {
    return (
        <div className="flex flex-row ">
            <div className="flex items-center">
                <img src={Navlogo} alt="" className="h-auto w-[40px] ml-5 max-w-full md:w-1/3 lg:ml-10 lg:mr-5 lg:w-20" />
            </div>
            <div className="flex w-full flex-row items-center justify-center gap-[0.05em] p-4 text-[20vw] text-white  lg:w-1/2 lg:justify-start lg:p-8 lg:text-[10.417vw] md:-ml-5">
                <div>
                    <h1 className="-ml-[0.055em] text-3xl md:text-5xl  font-bold md:font-extrabold leading-none tracking-widest">UOC</h1>
                    <h1 className="text-xs md:text-sm font-medium md:font-bold leading-none tracking-[.13em] md:tracking-[0.440em]">FRESHERS</h1>
                </div>

                <div className="mt-1 sm:mt-2 h-[0.55em] md:h-[0.35em] w-[0.01em] bg-white shrink-0"></div>

                <div className="mt-1 sm:mt-2">
                    <h1 className="text-[0.3em] md:text-[0.20em] font-extrabold leading-[0.967em]">20</h1>
                    <h1 className="text-[0.3em] md:text-[0.20em] font-extrabold leading-[0.967em]">26</h1>
                </div>
            </div>
        </div>
    );
}