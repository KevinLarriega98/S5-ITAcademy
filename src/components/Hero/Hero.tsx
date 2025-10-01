import './Hero.css'
import illustrationHero from '../../assets/illustration-hero.svg';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-media">
                    <div className="hero-bg"></div>
                    <img
                        src={illustrationHero}
                        alt="Illustration of the Bookmark app interface"
                        className="hero-image"
                    />
                </div>

                <div className="hero-text">
                    <h1>A Simple Bookmark Manager</h1>
                    <p>
                        A clean and simple interface to organize your favourite websites.
                        Open a new browser tab and see your sites load instantly. Try it for free.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">Get it on Chrome</button>
                        <button className="btn btn-terciary">Get it on Firefox</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;