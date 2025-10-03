import './Tabs.css';
import { useState } from 'react';

import illustration1 from '../../assets/illustration-features-tab-1.svg';
import illustration2 from '../../assets/illustration-features-tab-2.svg';
import illustration3 from '../../assets/illustration-features-tab-3.svg';

type Tab = {
    id: number;
    title: string;
    heading: string;
    text: string;
    image: string;
};

const tabsData: Tab[] = [
    { id: 1, title: 'Simple Bookmarking', heading: 'Bookmark in one click', text: 'Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.', image: illustration1 },
    { id: 2, title: 'Speedy Searching', heading: 'Intelligent search', text: 'Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.', image: illustration2 },
    { id: 3, title: 'Easy Sharing', heading: 'Share your bookmarks', text: 'Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.', image: illustration3 },
];

const Tabs = () => {
    const [activeTab, setActiveTab] = useState(1);

    return (
        <section className="section">
            <div className="container-max section-container section-container--tight">
                <div className="section-intro text-column">
                    <h1 className="heading-primary">Features</h1>
                    <p className="text-secondary">
                        Our aim is to make it quick and easy for you to access your favourite websites.
                        Your bookmarks sync between your devices so you can access them on the go.
                    </p>
                </div>

                <div className="tabs">
                    <div className="tab-buttons">
                        {tabsData.map(tab => (
                            <div className="tab-div" key={tab.id}>
                                <button
                                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    {tab.title}
                                </button>
                            </div>
                        ))}
                    </div>

                    {tabsData.map(tab => (
                        <div key={tab.id} className={`tab-content ${activeTab === tab.id ? 'active' : ''}`}>
                            <div className="media-wrapper">
                                <div className="media-bg-tab"></div>
                                <img src={tab.image} alt={`Illustration ${tab.id}`} className="hero-image" />
                            </div>
                            <div className="section-text text-column">
                                <h1 className="heading-primary">{tab.heading}</h1>
                                <p className="text-secondary">{tab.text}</p>
                                <button className="btn btn-primary tab-content-btn">More info</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Tabs;