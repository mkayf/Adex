import React from 'react'
function Card({ icon, title, desc, btnText }) {
    return (
        <li>
            <div className="service-card">
                <div className="card-icon">
                    <ion-icon name={icon} aria-hidden="true" />
                </div>
                <h3 className="h4 card-title">{title}</h3>
                <p className="card-text">
                    {desc}
                </p>
                <a href="#" className="btn-text">
                    <span className="span">{btnText}</span>
                    <ion-icon name="arrow-forward-outline" aria-hidden="true" />
                </a>
            </div>
        </li>
    )
}

export default Card
