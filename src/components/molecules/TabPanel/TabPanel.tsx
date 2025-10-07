import { Button } from "../../atoms";

type TabPanelProps = {
    image: string;
    heading: string;
    text: string;
    isActive: boolean;
    index: number;
};

const TabPanel = ({ image, heading, text, isActive, index }: TabPanelProps) => (
    <div className={`tab-content ${isActive ? "active" : ""}`.trim()}>
        <div className="media-wrapper">
            <div className="media-bg-tab"></div>
            <img src={image} alt={`Illustration ${index}`} className="hero-image" />
        </div>
        <div className="section-text text-column">
            <h1 className="heading-primary">{heading}</h1>
            <p className="text-secondary">{text}</p>
            <Button>
                More info
            </Button>
        </div>
    </div>
);

export default TabPanel;