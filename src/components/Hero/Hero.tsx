import './Hero.css';

import illustrationHero from '../../assets/illustration-hero.svg';

const Hero = () => {
    return (
        <section className="section hero">
            <div className="container-max section-container">
                <div className="media-wrapper">
                    <div className="media-bg"></div>
                    <img
                        src={illustrationHero}
                        alt="Illustration of the Bookmark app interface"
                        className="hero-image"
                    />
                </div>

                <div className="section-text text-column">
                    <h1 className="heading-primary">A Simple Bookmark Manager</h1>
                    <p className="text-secondary">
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
    );
};

export default Hero;