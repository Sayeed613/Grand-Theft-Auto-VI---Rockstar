import Sky from "../assets/Images/sky.png"
import girl from "../assets/Images/girl-bg.png"
import ps5 from "../assets/Images/ps5.png"
import bgImage from '../assets/Images/bg.png'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Hero = ({showContent}) => {
  useGSAP(() => {

    if(!showContent) return;

    gsap.to('.main', {
      scale:1,
      rotate:0,
      duration:2,
      delay:"-1",
      ease:"Expo.easeInOut"
    })
    gsap.to('.sky', {
      scale:1.1,
      rotate:0,
      duration:2,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })
    gsap.to('.bg', {
      scale:1.1,
      rotate:0,
      duration:2,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })
    gsap.to('.character', {
      scale:1.4,
      x:"-50%",
      bottom:"-20%",
      rotate:0,
      duration:2,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })
    gsap.to('.text', {
      scale:1,
      rotate:0,
      duration:2,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })

    const main = document.querySelector('.main');
    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * -1.2,
      });
    });
  }, [showContent]);
  return (
    <div className="landing w-full h-screen bg-black overflow-hidden relative ">
               <div className="image-div overflow-hidden relative h-screen w-full">
                 <img src={Sky} alt="" className="sky scale-[1.5] rotate-[-20deg] absolute top-0 left-0  w-full h-full object-cover" />
                 <img src={bgImage} alt="" className="bg scale-[1.9] rotate-[-3deg]  absolute top-0 left-0  w-full h-full object-cover " />
                 <div className="text flex flex-col gap-3 text-white absolute top-10 left-1/2 -translate-x-1/5 scale-[1.4] rotate-[-10deg]">
                   <h1 className='text-[8rem] leading-none -ml-40 '>grand</h1>
                   <h1 className='text-[8rem] leading-none ml-20'>theft</h1>
                   <h1 className='text-[8rem] leading-none  -ml-40'>auto</h1>
                 </div>
                 <img src={girl} alt="" className="absolute character h-[600px] -bottom-[100%] left-1/2 -translate-x-1/2 scale-[3] rotate-[-20deg]" />

               </div>
               <div className='btmbar absolute text-white bottom-0 left-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent '>
                 <div className='flex gap-4 items-center'>
                   <i className='text-4xl ri-arrow-down-line'></i>
                   <h3 className='text-xl font-serif'>Scroll Down</h3>
                 </div>
                 <img className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[55px] ' src={ps5} alt="" />
               </div>
             </div>
  );
};

export default Hero;
