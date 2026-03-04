import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import nav1 from "../assets/Images/nav-1.webp"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);

    // Animate Sidebar
    if (!isOpen) {
      gsap.to(sidebarRef.current, {
        x: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    } else {
      gsap.to(sidebarRef.current, {
        x: '-100%',
        duration: 0.8,
        ease: 'power3.inOut'
      });
    }

    // Animate lines into X
    gsap.to(topLineRef.current, {
      rotate: isOpen ? 0 : 45,
      y: isOpen ? 0 : 6,
      duration: 0.3
    });
    gsap.to(bottomLineRef.current, {
      rotate: isOpen ? 0 : -45,
      y: isOpen ? 0 : -6,
      duration: 0.3
    });
  }

  return (
    <>
      <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10  h-[100px]">
        <div className='logo flex items-center justify-between'>
          <h3 className='text-3xl text-white leading-none -mt-[8px]'>VI</h3>
          <div className="lines cursor-pointer flex flex-col gap-[5px]" onClick={toggleMenu}>
            <div ref={topLineRef} className="line w-10 h-2 bg-white origin-center"></div>
            <div ref={bottomLineRef} className="line w-10 h-2 bg-white origin-center"></div>
          </div>
        </div>
      </div>

      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 w-full h-screen bg-black text-white z-[9] "
        style={{ transform: 'translateX(-100%)' }}
      >
        <div className='flex items-center justify-between w-[90vh] h-screen overflow-hidden'>
            <img src={ nav1} alt="" className='h-full w-[100%] object-cover ' />
            <div className="absolute top-4 left-60 flex flex-row gap-6 text-white w-full">
                <p className='text-white'>People</p>
                <p>Places</p>
                <p>Trailers</p>
                <p>Downloads</p>
            </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
