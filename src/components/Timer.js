import {useState, useEffect} from "react";

function Timer (){
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        //start counting every 1 second
        const interval = setInterval(() => {
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);

        // Cleanup: stop counting if component is removed
        return () => clearInterval(interval);
    }, []); // Empty [] means run only once when page loads

    return(
        <div>
        <h2>Time since page load: {seconds} seconds</h2>
        </div>
    ); 
}
export default Timer;