import { useState } from "react";

function NameForm() {
    const [name, setName] = useState("");

    function handleChange(event) {
        setName(event.target.value);
    }

    return (
        <div>
            <h3>Enter your name:</h3>
            <input 
                type= "text"
                value={name}
                onChange={handleChange}
            />
            <p> Your name is: {name}</p>
        </div>
    );
}
export default NameForm;