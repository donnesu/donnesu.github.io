import { useRef, useLayoutEffect } from "react";
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './Scroll.css'
import LottieScrollTrigger from "./helper/lottieScrollTrigger";
import lottieJson from "../assets/world.json"


gsap.registerPlugin(ScrollTrigger)

export default function Scroll() {

  const lottieTween = useRef();
  //lottieanimation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!lottieTween.current) {
        const isMobile = window.matchMedia('(max-width: 700px)').matches;
        lottieTween.current = LottieScrollTrigger({
          trigger: 'top',
          target: '.lottie-container',
          animationData: isMobile
            ? {
                ...lottieJson,
                layers: lottieJson.layers.filter(
                  (layer) => !layer.nm?.startsWith('background ')
                ),
              }
            : lottieJson,
          rendererSettings: {
            preserveAspectRatio: isMobile ? 'xMidYMid slice' : 'xMidYMid meet',
          },
          speed: 'medium',
          start: '-10px -10px',
          end: '+=200%',
          pin: '.wrapper',
          scrub: 1,
          markers: false,
        });
      }

    });

    return () => {
      ctx.revert();
      lottieTween.current?.destroy();
      lottieTween.current = null;
    };
  }, []);


  return (
    <>
      <div className="wrapper">
        <div className="lottie-container"></div>
      </div>
    </>
  );
}


