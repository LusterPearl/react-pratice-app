import { useState } from "react";
function Temperature() {
    const [temp, setTemperature] = useState(20);

    function increase(){
        setTemperature (temp + 1);
    }

    function decrease(){
        setTemperature (temp - 1);
    }
    function reset(){
        setTemperature (20);
    }


    return(
        <div>
        <h2> I am setting temperature</h2>
        <p> Current Temperature: {temp}</p>

        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>reset</button>

        {temp < 10 && <p>It's freezing!</p>}
        {temp >= 10 && temp <= 30 &&<p> Nice and comfy</p>} 
        {temp > 30 && <p> its getting hot!</p>}
        </div>
    );
}
export default Temperature;