import { useState } from "react";

function LikeButton (){
    const [likes, setLikes] = useState(0)

    function increase() {
        setLikes (likes +1 );
    }

    function decrease() {
        setLikes (likes - 1);
    }

    function reset() {
        setLikes (0);
    }


    return (
        <div>
            <h4> Creating a like button: </h4>
            <p>Likes: {likes}</p>

            <button onClick={increase}>Like</button>
            <button onClick={decrease}>Unlike</button>
            <button onClick={reset}>FROM START</button>

            {/* message button*/}
            {likes > 9 && <p>You really like this!</p>}
            {likes < 1 && <p>You do not like this </p>}
            {likes === 0 && <p> we are back to the start </p>}
        </div>
    );
}
export default LikeButton;