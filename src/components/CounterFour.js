import { useState } from "react";

function CounterFour (){
    const [name, setName] = useState("");
    return(
        <section className="container">
            <h2>Welcome to React, {name}</h2>
            <div className="counter">
                <input type="text" placeholder="your name" 
                onChange={(e) => setName(e.target.value)}/>
            </div>
        </section>
    );
}

export default CounterFour;