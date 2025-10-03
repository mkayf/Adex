import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import heroBg from '../assets/images/hero-bg.jpg'
import Carousel from '../components/Carousel'
import Card from '../components/ui/card'
const cardData = [
    {
        icon: "call-outline",
        title: "24/7 Support",
        desc: "Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus cras justo.",
        btnText: "Lean More"
    },
    {
        icon: "shield-checkmark-outline",
        title: "Secure Payments",
        desc: "Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus cras justo.",
        btnText: "Leran more"
    },
    {
        icon: "pie-chart-outline",
        title: "Market Research",
        desc: "Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus cras justo.",
        btnText: "Learn more"
    },
    {
        icon: "shield-checkmark-outline",
        title: "Secure Payments",
        desc: "Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus cras justo.",
        btnText: "Learn more"
    }
]

function Home() {
    const theme = useContext(ThemeContext)
    console.log('theme ==>', theme)
    return (
        <div>

            <main>
                <article>
                    {/* 
  - #HERO
*/}
                    <section className="section hero " aria-label="home" style={{ backgroundImage: `url(${heroBg})` }}>
                        <div className="container">
                            <div className="hero-content">
                                <h1 className="h1 hero-title">Crafting project specific solutions with expertise.</h1>
                                <p className="hero-text">
                                    We’re a creative company that focuses on establishing long-term relationships with customers.
                                </p>
                                <div className="btn-wrapper">
                                    <a href="#" className="btn btn-primary">Explore Now</a>
                                    <a href="#" className="btn btn-outline">Contact Us</a>
                                </div>
                            </div>
                            <Carousel />
                        </div>
                    </section>
                    {/* 
  - #SERVICE
*/}
                    <section className="section service" aria-labelledby="service-label">
                        <div className="container">
                            <p className="section-subtitle" id="service-label">What We Do?</p>
                            <h2 className="h2 section-title">
                                The service we offer is specifically designed to meet your needs.
                            </h2>
                            <ul className="grid-list">
                                {
                                    cardData.map((card) => (
                                        <Card
                                            icon={card.icon}
                                            title={card.title}
                                            desc={card.desc} b
                                            tnText={card.btnText} />
                                    ))
                                }

                            </ul>
                        </div>
                    </section>
                    {/* 
  - #ABOUT
*/}
                    <section className="about" aria-labelledby="about-label">
                        <div className="container">
                            <figure className="about-banner">
                                <img src="./assets/images/about-banner.png" width={800} height={580} loading="lazy" alt="about banner" className="w-100" />
                            </figure>
                            <div className="about-content">
                                <p className="section-subtitle" id="about-label">Why Choose Us?</p>
                                <h2 className="h2 section-title">
                                    We bring solutions to make life easier for our clients.
                                </h2>
                                <ul>
                                    <li className="about-item">
                                        <div className="accordion-card expanded" data-accordion>
                                            <h3 className="card-title">
                                                <button className="accordion-btn" data-accordion-btn>
                                                    <ion-icon name="chevron-down-outline" aria-hidden="true" className="down" />
                                                    <spna className="span h5">Professional Design</spna>
                                                </button>
                                            </h3>
                                            <p className="accordion-content">
                                                Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo
                                                sit amet risus. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna,
                                                vel.
                                            </p>
                                        </div>
                                    </li>
                                    <li className="about-item">
                                        <div className="accordion-card" data-accordion>
                                            <h3 className="card-title">
                                                <button className="accordion-btn" data-accordion-btn>
                                                    <ion-icon name="chevron-down-outline" aria-hidden="true" className="down" />
                                                    <spna className="span h5">Top-Notch Support</spna>
                                                </button>
                                            </h3>
                                            <p className="accordion-content">
                                                Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo
                                                sit amet risus. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna,
                                                vel.
                                            </p>
                                        </div>
                                    </li>
                                    <li className="about-item">
                                        <div className="accordion-card" data-accordion>
                                            <h3 className="card-title">
                                                <button className="accordion-btn" data-accordion-btn>
                                                    <ion-icon name="chevron-down-outline" aria-hidden="true" className="down" />
                                                    <spna className="span h5">Exclusive Assets</spna>
                                                </button>
                                            </h3>
                                            <p className="accordion-content">
                                                Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo
                                                sit amet risus. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna,
                                                vel.
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                    {/* 
  - #FEATURE
*/}
                    <section className="section feature" aria-labelledby="feature-label">
                        <div className="container">
                            <figure className="feature-banner">
                                <img src="./assets/images/feature-banner.png" width={800} height={531} loading="lazy" alt="feature banner" className="w-100" />
                            </figure>
                            <div className="feature-content">
                                <p className="section-subtitle" id="feautre-label">Our Solutions</p>
                                <h2 className="h2 section-title">
                                    We make your spending stress-free for you to have the perfect control.
                                </h2>
                                <p className="section-text">
                                    Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cras justo odio,
                                    dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus.
                                </p>
                                <ul className="feature-list">
                                    <li>
                                        <div className="feature-card">
                                            <div className="card-icon">
                                                <ion-icon name="checkmark" aria-hidden="true" />
                                            </div>
                                            <span className="span">
                                                Aenean quam ornare. Curabitur blandit.
                                            </span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="feature-card">
                                            <div className="card-icon">
                                                <ion-icon name="checkmark" aria-hidden="true" />
                                            </div>
                                            <span className="span">
                                                Nullam quis risus eget urna mollis ornare.
                                            </span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="feature-card">
                                            <div className="card-icon">
                                                <ion-icon name="checkmark" aria-hidden="true" />
                                            </div>
                                            <span className="span">
                                                Etiam porta euismod malesuada mollis.
                                            </span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="feature-card">
                                            <div className="card-icon">
                                                <ion-icon name="checkmark" aria-hidden="true" />
                                            </div>
                                            <span className="span">
                                                Vivamus sagittis lacus vel augue rutrum.
                                            </span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                    {/* 
  - #STATS
*/}
                    <section className="stats" aria-label="our stats">
                        <div className="container">
                            <ul className="stats-card has-bg-image">
                                <li>
                                    <p className="card-text">
                                        <span className="h1">7518</span>
                                        <spna className="span">Completed Projects</spna>
                                    </p>
                                </li>
                                <li>
                                    <p className="card-text">
                                        <span className="h1">3472</span>
                                        <spna className="span">Happy Customers</spna>
                                    </p>
                                </li>
                                <li>
                                    <p className="card-text">
                                        <span className="h1">2184</span>
                                        <spna className="span">Expert Employees</spna>
                                    </p>
                                </li>
                                <li>
                                    <p className="card-text">
                                        <span className="h1">4523</span>
                                        <spna className="span">Awards Won</spna>
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </section>
                    {/* 
  - #PROJECT
*/}
                    <section className="section project" aria-labelledby="project-label">
                        <div className="container">
                            <p className="section-subtitle" id="project-label">Case Studies</p>
                            <h2 className="h2 section-title">
                                Check out some of our awesome projects with creative ideas and great design.
                            </h2>
                            <ul className="grid-list">
                                <li>
                                    <div className="project-card">
                                        <figure className="card-banner img-holder" style={{ "--width": "560", "--height": "350" }}>
                                            <img src="./assets/images/blog-1.jpg" width={560} height={350} loading="lazy" alt="Ligula tristique quis risus" className="img-cover" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3">
                                                <a href="#" className="card-title">Ligula tristique quis risus</a>
                                            </h3>
                                            <p className="card-text">
                                                Mauris convallis non ligula non interdum. Gravida vulputate convallis tempus vestibulum cras
                                                imperdiet nun eu dolor.
                                            </p>
                                            <ul className="card-meta-list">
                                                <li className="card-meta-item">
                                                    <ion-icon name="calendar-outline" aria-hidden="true" />
                                                    <time className="meta-text" dateTime="2022-04-14">14 Apr 2022</time>
                                                </li>
                                                <li className="card-meta-item">
                                                    <ion-icon name="document-text-outline" aria-hidden="true" />
                                                    <span className="meta-text">Coding</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="project-card">
                                        <figure className="card-banner img-holder" style={{ "--width": "560", "--height": "350" }}>
                                            <img src="./assets/images/blog-2.jpg" width={560} height={350} loading="lazy" alt="Nullam id dolor elit id nibh" className="img-cover" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3">
                                                <a href="#" className="card-title">Nullam id dolor elit id nibh</a>
                                            </h3>
                                            <p className="card-text">
                                                Mauris convallis non ligula non interdum. Gravida vulputate convallis tempus vestibulum cras
                                                imperdiet nun eu dolor.
                                            </p>
                                            <ul className="card-meta-list">
                                                <li className="card-meta-item">
                                                    <ion-icon name="calendar-outline" aria-hidden="true" />
                                                    <time className="meta-text" dateTime="2022-03-29">29 Mar 2022</time>
                                                </li>
                                                <li className="card-meta-item">
                                                    <ion-icon name="document-text-outline" aria-hidden="true" />
                                                    <span className="meta-text">Workspace</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="project-card">
                                        <figure className="card-banner img-holder" style={{ "--width": "560", "--height": "350" }}>
                                            <img src="./assets/images/blog-3.jpg" width={560} height={350} loading="lazy" alt="Ultricies fusce porta elit" className="img-cover" />
                                        </figure>
                                        <div className="card-content">
                                            <h3 className="h3">
                                                <a href="#" className="card-title">Ultricies fusce porta elit</a>
                                            </h3>
                                            <p className="card-text">
                                                Mauris convallis non ligula non interdum. Gravida vulputate convallis tempus vestibulum cras
                                                imperdiet nun eu dolor.
                                            </p>
                                            <ul className="card-meta-list">
                                                <li className="card-meta-item">
                                                    <ion-icon name="calendar-outline" aria-hidden="true" />
                                                    <time className="meta-text" dateTime="2022-02-26">26 Feb 2022</time>
                                                </li>
                                                <li className="card-meta-item">
                                                    <ion-icon name="document-text-outline" aria-hidden="true" />
                                                    <span className="meta-text">Meeting</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </section>
                    {/* 
  - #CTA
*/}
                    <section className="cta" aria-label="call to action">
                        <div className="container">
                            <h2 className="h2 section-title">
                                Join our community by using our services and grow your business.
                            </h2>
                            <a href="#" className="btn btn-primary">Try it For Free</a>
                        </div>
                    </section>
                </article>
            </main>
            {/* 
    - #FOOTER
  */}
            <footer className="footer">
                <div className="container grid-list">
                    <div className="footer-brand">
                        <a href="#" className="logo">
                            <img src="logo-light.svg" width={74} height={24} alt="Adex home" />
                        </a>
                        <p className="footer-text">
                            © 2022 codewithsadee. <br /> All rights reserved.
                        </p>
                        <ul className="social-list">
                            <li>
                                <a href="#" className="social-link">
                                    <ion-icon name="logo-facebook" />
                                </a>
                            </li>
                            <li>
                                <a href="#" className="social-link">
                                    <ion-icon name="logo-twitter" />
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
                    </div>
                    <ul className="footer-list">
                        <li>
                            <p className="h4 footer-list-title">Get in Touch</p>
                        </li>
                        <li>
                            <address className="footer-text">
                                Moonshine St. 14/05 Light City, London, United Kingdom
                            </address>
                        </li>
                        <li>
                            <a href="mailto:info@email.com" className="footer-link">info@email.com</a>
                        </li>
                        <li>
                            <a href="tel:001234567890" className="footer-link">00 (123) 456 78 90</a>
                        </li>
                    </ul>
                    <ul className="footer-list">
                        <li>
                            <p className="h4 footer-list-title">Learn More</p>
                        </li>
                        <li>
                            <a href="#" className="footer-link">About Us</a>
                        </li>
                        <li>
                            <a href="#" className="footer-link">Our Story</a>
                        </li>
                        <li>
                            <a href="#" className="footer-link">Projects</a>
                        </li>
                        <li>
                            <a href="#" className="footer-link">Terms of Use</a>
                        </li>
                        <li>
                            <a href="#" className="footer-link">Privacy Policy</a>
                        </li>
                    </ul>
                    <div className="footer-list">
                        <p className="h4 footer-list-title">Our Newsletter</p>
                        <p className="footer-text">
                            Subscribe to our newsletter to get our news &amp; deals delivered to you.
                        </p>
                        <form action className="input-wrapper">
                            <input type="email" name="email_address" placeholder="Email Address" required className="input-field" />
                            <button type="submit" className="submit-btn">Join</button>
                        </form>
                    </div>
                </div>
            </footer>
            {/* 
    - custom js link
  */}
            {/* 
    - ionicon
  */}
        </div>
    )
}

export default Home
