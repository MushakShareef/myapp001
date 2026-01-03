"use client";

import { useEffect, useRef } from "react";


export default function Home() {
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY.current ? 1 : -1;

      const backPaper = document.querySelector(".paper-back") as HTMLElement;
      const frontPaper = document.querySelector(".paper-front") as HTMLElement;

      if (backPaper && frontPaper) {
        backPaper.style.transform =
          `translateX(-50%) rotate(${direction * -8}deg)`;

        frontPaper.style.transform =
          `translateX(-50%) rotate(${direction * 6}deg)`;
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div >
      <main>

       <section className="relative flex justify-center md:justify-end px-4 mt-10">
          <div className="board relative w-full md:w-[350px] h-[250px]">
            {/* Board nails */}
            <span className="nail nail-tl"></span>
            <span className="nail nail-tr"></span>
            <span className="nail nail-bl"></span>
            <span className="nail nail-br"></span>

            <div className="paper-stack">
              <div className="paper paper-back">
                Be Yogi
              </div>

              <div className="paper paper-front">
                Be Holy, Be Happy
              </div>
              <div className="pin"></div>
            </div>
          </div>
        </section>

        <div className="flower-pot">
          <div className="flower-img">
            <img src="/1.png" alt="Flower" />
          </div>

          <div className="flower-text">            
              Design inspired by values.            
          </div>
        </div>
       
      </main>
    </div>
  );
}
