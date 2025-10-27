import { useState, useEffect } from "react";

function TimerCounts () {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval;

        if (isRunning) {
            interval = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        }

        //cleanup
        return () => clearInterval(interval);
    }, [isRunning]);

    function startTimer() {
        setIsRunning(true);
    }

    function pauseTimer() {
        setIsRunning(false);
    }

    function resetTimer() {
        setTime(0);
        setIsRunning(false);
    }

    return(
        <div>
            <h2>Timer: {time} seconds</h2>
            <button onClick={startTimer}>Start</button>
            <button onClick={pauseTimer}>Pause</button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );

}
export default TimerCounts;