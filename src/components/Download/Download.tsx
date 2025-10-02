import './Download.css';
import logoChrome from '../../assets/logo-chrome.svg';
import logoFirefox from '../../assets/logo-firefox.svg';
import logoOpera from '../../assets/logo-opera.svg';
import bgDots from '../../assets/bg-dots.svg';

type BrowserExtension = {
    id: string;
    name: string;
    minVersion: string;
    logo: string;
};

const downloadCards: BrowserExtension[] = [
    { id: 'chrome', name: 'Chrome', minVersion: 'Minimum version 62', logo: logoChrome },
    { id: 'firefox', name: 'Firefox', minVersion: 'Minimum version 55', logo: logoFirefox },
    { id: 'opera', name: 'Opera', minVersion: 'Minimum version 46', logo: logoOpera },
];

const Download = () => {
    return (
        <section className="download">
            <div className="container-max download-container">
                <div className="download-text text-column">
                    <h1 className="heading-primary">Download the extension</h1>
                    <p className="text-secondary">
                        We've got more browsers in the pipeline. Please do let us know if you've got a favourite you'd
                        like us to prioritize.
                    </p>
                </div>

                <div className="download-cards">
                    {downloadCards.map(({ id, name, minVersion, logo }) => (
                        <article key={id} className="download-card">
                            <div className="download-card-body text-column">
                                <img src={logo} alt={`${name} logo`} className="download-card-logo" />
                                <h2 className="download-card-title">Add to {name}</h2>
                                <p className="text-secondary">{minVersion}</p>
                            </div>
                            <img src={bgDots} alt="" aria-hidden="true" className="download-card-dots" />
                            <div className="download-card-cta">
                                <button type="button" className="btn btn-primary">
                                    Add & install Extension
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Download;