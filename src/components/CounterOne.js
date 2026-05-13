function CounterOne(){
    let count = 0;

    const increment = () => {
        count++;
        printCount();
    }
    const decrement = () => {
        count--;
        printCount();
    }
    const printCount = () => {
        console.log(count);
    }
    
    return(
        <section className="container">
            <h1>This is we are Learning states and Hooks in 4 js files.</h1>
            <h2>Updating variable (count) without state (Bad practce)</h2>
            <div className="counter">
                <input type="button" value="Minus" onClick={decrement}/>
                <input type="text" value={count} readOnly/>
                <input type="button" value="Plus" onClick={increment}/>
            </div>
        </section>
      
    )
}

export default CounterOne;