 import { useReducer } from "react";
 
// we can crete reducer function after and before the following function 
function reducer(count, action){
    switch(action.type){
        case 'Increment':
            return count + 1;
        case 'Decrement':
            return count - 1;
        case 'Reset':
            return 0;
        default:
            return count;
    }
}

 function CounterFive () {
    const [count, dispatch] = useReducer (reducer, 0);
    return(
         <section className="container">
            <h2>Use of reducer functions and dispatch</h2>
            <div className="counter">
                <input type="button" value="Minus" disabled={count===0} onClick={() => dispatch({type: "Decrement"})}/>
                <input type="text" value={count} readOnly/>
                <input type="button" value="Plus" disabled={count===10} onClick={() => dispatch ({type: "Increment"})}/>
                <input type="button" value="Reset" disabled={count===0}onClick={() => dispatch({type: "Reset"})}/>
            </div>
        </section>
    );
 }

 export default CounterFive;