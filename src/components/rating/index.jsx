import { useState } from 'react';
import style from './Rating.module.css';

const ratingList = [
    'https://www.clipartmax.com/png/small/67-676995_5-star-rating-png.png',
    'https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png',
    'https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png',
    'https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png'
] // 5* - 3* - 2* - 1*

function Rating() {
    const [ratingValue, setRatingValue] = useState(0);
    function chooseRatingPic(ratingValue) {
        if (!ratingValue) {
            return ratingList[0];
        } else if (ratingValue === 4) {
            return ratingList[0];
        } else if (ratingValue === 3) {
            return ratingList[1];
        } else if (ratingValue === 2) {
            return ratingList[2];
        } else {
            return ratingList[3];
        }
    }
    return (
        <div className={style.rating}>
            <div className={style.rating_btns}>
                <h3>Choose your rating: </h3>
                <button onClick={() => setRatingValue(4)}>Excellent</button>
                <button onClick={() => setRatingValue(3)}>Good</button>
                <button onClick={() => setRatingValue(2)}>Acceptable</button>
                <button onClick={() => setRatingValue(1)}>Bad</button>
            </div>
             <div>
                <img src={chooseRatingPic(ratingValue)} />
            </div>
        </div>
    )
}
export default Rating; 