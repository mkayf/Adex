import React from 'react'
import { Link } from 'react-router-dom'
import { ThemeContext } from '../context/ThemeContext'
import { useContext } from 'react'
import Button from './ui/Button'

function Header() {
    const theme = useContext(ThemeContext)

    return (

        <header className="header" data-header>
            <div className="container">
                <a href="#" className="logo">
                    <img src="./assets/images/logo-light.svg" width={74} height={24} alt="Adex home" className="logo-light" />
                    <img src="./assets/images/logo-dark.svg" width={74} height={24} alt="Adex home" className="logo-dark" />
                </a>
                <nav className="navbar" data-navbar>
                    <div className="navbar-top">
                        <a href="#" className="logo">
                            <img src="./assets/images/logo-light.svg" width={74} height={24} alt="Adex home" />
                        </a>
                        <button className="nav-close-btn" aria-label="close menu" data-nav-toggler>
                            <ion-icon name="close-outline" aria-hidden="true" />
                        </button>
                    </div>
                    <ul className="navbar-list">
                        <li>
                            <a href="#" className="navbar-link">Home</a>
                        </li>
                        <li>
                            <a href="#" className="navbar-link">About</a>
                        </li>
                        <li>
                            <a href="#" className="navbar-link">Projects</a>
                        </li>
                        <li>
                            <a href="#" className="navbar-link">Blog</a>
                        </li>
                        <li>
                            <a href="#" className="navbar-link">Contact</a>
                        </li>
                    </ul>
                    <div className="wrapper">
                        <a href="mailto:info@email.com" className="contact-link">info@email.com</a>
                        <a href="tel:001234567890" className="contact-link">00 (123) 456 78 90</a>
                    </div>
                    <ul className="social-list">
                        <li>
                            <a href="#" className="social-link">
                                <ion-icon name="logo-twitter" />
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <ion-icon name="logo-facebook" />
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <ion-icon name="logo-dribbble" />
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <ion-icon name="logo-instagram" />
                            </a>
                        </li>
                        <li>
                            <a href="#" className="social-link">
                                <ion-icon name="logo-youtube" />
                            </a>
                        </li>
                    </ul>
                </nav>
                <a href="#" className="btn btn-primary">Free Trial</a>
                <button className="nav-open-btn" aria-label="open menu" data-nav-toggler>
                    <ion-icon name="menu-outline" aria-hidden="true" />
                </button>
                <div className="overlay" data-nav-toggler data-overlay />
            </div>
        </header>
    )
}

export default Header
