import { useState, useEffect } from "react";

function StopWatch() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval;

        if (isRunning) {
            interval = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
    }

    // cleanup
    return () => clearInterval(interval);
}, [isRunning]);

    function start (){
        setIsRunning(true)
    };

    function pause (){
        setIsRunning(false)
    };

    function reset (){
        setTime(0)
        setIsRunning(false)
    };

    return(
        <div>
            <h2> Time is reading now {time} now</h2>

            <button onClick={start}>Start</button>
            <button onClick={pause}>Pause</button>
            <button onClick={reset}>Reset</button>

            {/* message */}
            {isRunning && <p>Running..</p>}
            {!isRunning && time > 0 && <p>Paused</p>}
            {time === 0 && <p>Ready to start</p>}
            
        </div>

    );
}
export default StopWatch;