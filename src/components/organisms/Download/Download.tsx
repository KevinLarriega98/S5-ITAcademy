import "./Download.css";

import { DownloadCard } from "../../molecules";

import logoChrome from "../../../assets/logo-chrome.svg";
import logoFirefox from "../../../assets/logo-firefox.svg";
import logoOpera from "../../../assets/logo-opera.svg";
import bgDots from "../../../assets/bg-dots.svg";

type BrowserExtension = {
    id: string;
    name: string;
    minVersion: string;
    logo: string;
};

const downloadCards: BrowserExtension[] = [
    { id: "chrome", name: "Chrome", minVersion: "Minimum version 62", logo: logoChrome },
    { id: "firefox", name: "Firefox", minVersion: "Minimum version 55", logo: logoFirefox },
    { id: "opera", name: "Opera", minVersion: "Minimum version 46", logo: logoOpera },
];

const Download = () => {
    return (
        <section className="section" id="pricing">
            <div className="container-max section-container">
                <div className="section-intro text-column">
                    <h1 className="heading-primary">Download the extension</h1>
                    <p className="text-secondary">
                        We've got more browsers in the pipeline. Please do let us know if you've got a favourite you'd
                        like us to prioritize.
                    </p>
                </div>

                <div className="download-cards">
                    {downloadCards.map(({ id, name, minVersion, logo }) => (
                        <DownloadCard
                            key={id}
                            browserName={name}
                            minVersion={minVersion}
                            logo={logo}
                            dotsImage={bgDots}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Download;