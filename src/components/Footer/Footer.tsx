import "./Footer.css";

import logoBookmarkWhite from "../../assets/logo-bookmark-white.svg";
import iconFacebook from "../../assets/icon-facebook.svg";
import iconFacebookRed from "../../assets/icon-red-facebook.svg";
import iconTwitter from "../../assets/icon-twitter.svg";
import iconTwitterRed from "../../assets/icon-red-twitter.svg";

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-cta section">
                <div className="container-max section-container footer-cta-inner">
                    <div className="footer-cta-text text-column">
                        <p className="footer-cta-label">35.000+ ALREADY JOINED</p>
                        <h2 className="footer-cta-heading">Stay up-to-date with what we're doing</h2>
                    </div>
                    <form className="footer-cta-form">
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Enter your email address"
                            aria-label="Email address"
                        />
                        <button type="submit" className="btn btn-secondary">Contact us</button>
                    </form>
                </div>
            </div>
            <div className="footer-nav">
                <div className="container-max footer-nav-inner">
                    <ul className="footer-links">
                        <li className="footer-logo">
                            <a href="#">
                                <img src={logoBookmarkWhite} alt="Logo Bookmark" />
                            </a>
                        </li>
                        <li><a href="#features">FEATURES</a></li>
                        <li><a href="#pricing">PRICING</a></li>
                        <li><a href="#contact">CONTACT</a></li>
                    </ul>
                    <div className="footer-social">
                        <a href="#" className="footer-social-link" aria-label="Facebook">
                            <span className="footer-social-icon">
                                <img src={iconFacebook} alt="" aria-hidden="true" data-icon="default" />
                                <img src={iconFacebookRed} alt="" aria-hidden="true" data-icon="hover" />
                            </span>
                        </a>
                        <a href="#" className="footer-social-link" aria-label="Twitter">
                            <span className="footer-social-icon">
                                <img src={iconTwitter} alt="" aria-hidden="true" data-icon="default" />
                                <img src={iconTwitterRed} alt="" aria-hidden="true" data-icon="hover" />
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
