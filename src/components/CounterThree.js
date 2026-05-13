import { Component } from "react";

// This is way which we are not going to use this in future this is an Old approach 

class CounterThree extends Component{
state = { count: 0 }

    // increment = () => {
    //     this.setState({
    //         count: this.state.count + 1      // there are two ways to do that either this or 
    //     });
    // }

    decrement = () => {
        this.setState({
            count: this.state.count - 1
        });
    }
    render (){
        return(
        <section className="container">
            <h2>Class with state Object (Old practice)</h2>
            <div className="counter">
                <input type="button" value="Minus" onClick={this.decrement}/>
                <input type="text" value={this.state.count} readOnly/>
                <input 
                 type="button" 
                  value="Plus" 
                   onClick={() => {this.setState({count: this.state.count + 1});   // OR this one in one line to do that. 
                }}/>
            </div>
        </section>
        )
    }
}

export default CounterThree; 