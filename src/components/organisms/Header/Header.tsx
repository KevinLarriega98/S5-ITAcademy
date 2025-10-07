import "./Header.css";
import { useRef } from "react";

import { Button } from "../../atoms";

import logoBookmark from "../../../assets/logo-bookmark.svg";
import logoBookmarkAllWhite from "../../../assets/logo-bookmark-all-white.svg";
import iconClose from "../../../assets/icon-close.svg";
import iconHamburger from "../../../assets/icon-hamburger.svg";
import iconFacebook from "../../../assets/icon-facebook.svg";
import iconTwitter from "../../../assets/icon-twitter.svg";

const Header = () => {
    const navbarRef = useRef<HTMLElement>(null);
    const menuIconRef = useRef<HTMLImageElement>(null);
    const logoRef = useRef<HTMLImageElement>(null);

    const toggleMenu = () => {
        const navbar = navbarRef.current;
        const menuIcon = menuIconRef.current;
        const logo = logoRef.current;

        if (!navbar || !menuIcon || !logo) return;

        navbar.classList.toggle("open");

        if (navbar.classList.contains("open")) {
            menuIcon.src = iconClose;
            menuIcon.alt = "Close menu icon";
            logo.src = logoBookmarkAllWhite;
            logo.alt = "Logo Bookmark White";
        } else {
            menuIcon.src = iconHamburger;
            menuIcon.alt = "Open menu icon";
            logo.src = logoBookmark;
            logo.alt = "Logo Bookmark";
        }
    };

    return (
        <header className="site-header">
            <nav className="navbar" ref={navbarRef}>
                <div className="navbar-inner container-max">
                    <a href="#">
                        <img src={logoBookmark} alt="Logo Bookmark" ref={logoRef} />
                    </a>
                    <button className="menu-toggle" aria-label="Toggle menu" onClick={toggleMenu} type="button">
                        <img src={iconHamburger} alt="Menu icon" ref={menuIconRef} />
                    </button>
                    <ul className="nav-links">
                        <li>
                            <a href="#features">FEATURES</a>
                        </li>
                        <li>
                            <a href="#pricing">PRICING</a>
                        </li>
                        <li>
                            <a href="#contact">CONTACT</a>
                        </li>
                        <li>
                            <Button variant="secondary">LOGIN</Button>
                        </li>
                        <li className="social-icons">
                            <a href="#">
                                <img src={iconFacebook} alt="Facebook" />
                            </a>
                            <a href="#">
                                <img src={iconTwitter} alt="Twitter" />
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;