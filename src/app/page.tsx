
"use client";
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function Home() {
  const router = useRouter();
  const [active, setActive] = useState('projects');

  const textRef = useRef(null);
  const buttonFRef = useRef(null);

  useEffect(() => {
    const buttons = gsap.utils.toArray(".hover-btn")  as HTMLElement[];
    buttons.forEach(btn => {
      btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.1, color : "#2563eb", duration: 0.2, ease: "power2.out" }));
      btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, color : "#1c1c1c", duration: 0.2, ease: "power2.out" }));
    });

    const tl = gsap.timeline();

    tl.to(
      textRef.current,
      {
        strokeOpacity: 0,
        fillOpacity: 1,
        fontSize: 120,
        duration: 0.2,
        ease: "power3.out"
      },
      0.2
    );

    tl.to(
      buttonFRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power3.out"
      },
      0.2
    );
    
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="inline-flex flex-col items-center gap-10">
        {/* <h1 className=" font-montserrat text-7xl font-extrabold">
          Luke Gahng-Guzen
        </h1> */}
         <svg width="800" height="100" viewBox="0 0 800 150">
            <text
              ref={textRef}
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="115px"
              fontFamily="Montserrat"
              fill="black"
              fillOpacity="0"
              stroke="black"
              strokeWidth="2"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              style={{paintOrder: 'stroke fill', fontWeight: 800}}
            >
              Luke Gahng-Guzen
            </text>
          </svg>

        <div className="flex justify-center w-2/3 opacity-0 scale-60" ref={buttonFRef}>
          <div className="w-1/2 text-center">
            <div className='flex items-center justify-center h-10 w- 1/2 hover-btn'>
              <h1 className=" font-montserrat text-lg font-bold">
                PROJECTS
              </h1>
            </div>
          </div>
          <div className="w-1/2 text-center">
            <div className='flex items-center justify-center h-10 w- 1/2 hover-btn'>
              <h1 className=" font-montserrat text-lg font-bold">
                GAMES
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
   
  );
}