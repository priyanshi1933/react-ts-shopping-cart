import { useReducer } from "react";

export function Home() {

  function reducer(state:any, action:any) {
    switch (action.type) {
      case "increment":
        return { count: state.count + 1 };
      case "decrement":
        if(state.count>0)
            return { count: state.count - 1 };
        else
            return {count:0}
      case "reset":
        return {count:0}
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h1>UseReducer Example</h1>
      <h2>Count: {state.count}</h2>
      <button className="btn btn-primary" style={{width:'100px'}} onClick={() => dispatch({ type: "increment" })}>+</button>
      <button className="btn btn-primary ms-3" style={{width:'100px'}} onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button className="btn btn-danger ms-3" style={{width:'100px'}} onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
