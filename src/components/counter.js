import { useState, useEffect } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    // using useEffect runs every time "count" changes
    useEffect(() => {
        console.log("The count is now:", count);
    }, [count]); 

    //function increase() {
       // setCount(count + 1);
    //} 

    //function decrease(){
       // setCount(count - 1);
    //}

    //function reset(){
       // setCount(0);
    //} 

    return (
        <div>
            <h2>Current Count: {count} </h2>
            <button onClick= {() => setCount(count + 1)}>Add</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

export default Counter;