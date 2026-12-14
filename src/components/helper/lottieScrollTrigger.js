import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import lottie from 'lottie-web';

function LottieScrollTrigger(vars) {
  let playhead = { frame: 0 },
    target = gsap.utils.toArray(vars.target)[0],
    speeds = { slow: '+=2000', medium: '+=1000', fast: '+=500' },
    st = {
      trigger: target,
      pin: true,
      start: 'top top',
      end: speeds[vars.speed] || '+=1000',
      scrub: 1,
    },
    animation = lottie.loadAnimation({
      container: target,
      renderer: vars.renderer || 'svg',
      rendererSettings: vars.rendererSettings,
      loop: false,
      autoplay: false,
      path: vars.path,
      animationData: vars.animationData,
    });
  for (let p in vars) {
    if (p !== 'rendererSettings') {
      st[p] = vars[p];
    }
  }
  animation.addEventListener('DOMLoaded', function () {
    animation.scrollTween = gsap.to(playhead, {
      duration: vars.duration || 0.5,
      delay: vars.delay || 0,
      frame: animation.totalFrames - 1,
      ease: vars.ease || 'none',
      onUpdate: () => {
        animation.goToAndStop(playhead.frame, true);
        if (window.matchMedia('(max-width: 700px)').matches) {
          const progress = playhead.frame / Math.max(animation.totalFrames - 1, 1);
          const fadeStart = 0.88;
          const opacity = Math.max(0, Math.min(1, (1 - progress) / (1 - fadeStart)));
          const wrapper = target.closest('.wrapper');
          if (wrapper) wrapper.style.opacity = opacity;
        }
      },
      scrollTrigger: st,
    });
  
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });

  const destroy = animation.destroy.bind(animation);
  animation.destroy = () => {
    animation.scrollTween?.scrollTrigger?.kill();
    animation.scrollTween?.kill();
    destroy();
  };

  return animation;
}

export default LottieScrollTrigger;
