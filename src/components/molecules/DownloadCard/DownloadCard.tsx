import { Button } from "../../atoms";

type DownloadCardProps = {
    browserName: string;
    minVersion: string;
    logo: string;
    dotsImage: string;
};

const DownloadCard = ({ browserName, minVersion, logo, dotsImage }: DownloadCardProps) => (
    <article className="download-card">
        <div className="download-card-body text-column">
            <img src={logo} alt={`${browserName} logo`} className="download-card-logo" />
            <h2 className="download-card-title">Add to {browserName}</h2>
            <p className="text-secondary">{minVersion}</p>
        </div>
        <img src={dotsImage} alt="" aria-hidden="true" className="download-card-dots" />
        <div className="download-card-cta">
            <Button variant="primary">
                Add &amp; install Extension
            </Button>
        </div>
    </article>
);

export default DownloadCard;