import './Projects.css'
import CardHelper from './helper/CardHelper'
import { useEffect, useRef, useState } from 'react'
import gitHubIcon from '../assets/github-mark.png'
import resume from '../assets/resume.svg'
import linkedin from '../assets/LI-In-Bug.png'
import imageA from '../assets/craghero.png'
import imageB from '../assets/muckcardimg.png'
import imageC from '../assets/foresightcard.svg'
import imageD from '../assets/ecocarcard.png'
import resumePDF from '../assets/Su_Donne_Resume_F2026.pdf'

import fallbackProjects from '../data/projectsFallback.json';


const imageMap = {
  "imageA": imageA,
  "imageB": imageB,
  "imageC": imageC,
  "imageD": imageD,
};

export default function Projects() {
  const displayedPosts = fallbackProjects;
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title || !('IntersectionObserver' in window)) {
      setTitleVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTitleVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '-8% 0px -75% 0px', threshold: 0 });

    observer.observe(title);
    return () => observer.disconnect();
  }, []);

  return (
    <div className='projects-container'>
      <div ref={titleRef} className={`title projects-title${titleVisible ? ' is-visible' : ''}`}>
        ...and I make projects
      </div>
      <div className="card_container">
        {displayedPosts.map((post) => (
          <CardHelper
            key={post.slug}
            title={post.title}
            image={imageMap[post.image]}
            link={post.slug}
          />
        ))}
      </div>
      <div className='links'>
        <a href="https://github.com/donnesu?tab=repositories" target='_blank' rel="noreferrer">
          <img className='link' src={gitHubIcon} alt="GitHub" />
        </a>
        <a href={resumePDF} target='_blank' rel="noreferrer">
          <img className='link' src={resume} alt="Resume" />
        </a>
        <a href="https://linkedin.com/in/donne-su" target='_blank' rel="noreferrer">
          <img className='link' src={linkedin} alt="LinkedIn" />
        </a>
      </div>
    </div>
  )
}
