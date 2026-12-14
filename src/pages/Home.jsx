import { useEffect } from "react"
import Projects from "../components/Projects"
import Scroll from "../components/Scroll.jsx"
import '../index.css'

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
      }, []);

    return(
        <div className="home-page">
            <section className="home-projects">
                <Projects />
            </section>
            <Scroll/>
        </div>
    )
}

export default Home
