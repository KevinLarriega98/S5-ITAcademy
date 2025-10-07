import "./Hero.css";

import { Button } from "../../atoms";

import illustrationHero from "../../../assets/illustration-hero.svg";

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
                        A clean and simple interface to organize your favourite websites. Open a new browser tab and see
                        your sites load instantly. Try it for free.
                    </p>
                    <div className="hero-buttons">
                        <Button variant="primary">Get it on Chrome</Button>
                        <Button variant="tertiary">Get it on Firefox</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;