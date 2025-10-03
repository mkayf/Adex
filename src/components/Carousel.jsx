import React, { useEffect, useState } from 'react'



const arr = ['hero-slide-1.jpg', 'hero-slide-2.jpg', 'hero-slide-3.jpg', 'blog-1.jpg', 'blog-2.jpg', 'blog-3.jpg', 'blog-4.jpg',];
// arr.lengh is max length
//  min length is 1
function Carousel() {

    const [count, setCount] = useState(1);

    const [translate, setTranslate] = useState('');

    useEffect(() => {
        if (count == 1) {
            setTranslate('-0%');
        } else {
            setTranslate(`-${count - 1}00%`);
        }
    }, [count])

    return (
        <div className="hero-slider" data-slider>
            <div className="slider-inner">
                <ul className="slider-container" data-slider-container style={{ transform: `translateX(${translate})` }}>

                    {arr.map((img) => {

                        return <li key={img} className="slider-item ">
                            <figure className="img-holder" style={{ "--width": "575", "--height": "550" }}>
                                <img src={`./assets/images/${img}`} width={"100%"} height={550} alt className="img-cover" />
                            </figure>
                        </li>

                    })}
                </ul>
            </div>
            <button className="slider-btn prev" aria-label="slide to previous" onClick={() => setCount((count) => {
                return count < 2 ? arr.length : count - 1;
            })} data-slider-prev>
                <ion-icon name="arrow-back" />
            </button>
            <button className="slider-btn next" aria-label="slide to next" onClick={() => setCount((count) => {
                return count >= arr.length ? 1 : count + 1;
            })} data-slider-next>
                <ion-icon name="arrow-forward" />
            </button>
        </div>
    )
}

export default Carousel
