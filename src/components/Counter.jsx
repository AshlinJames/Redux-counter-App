import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset } from "../redux/counterSlice";

function Counter() {
  //to select state from redux storage
  const { count } = useSelector(state => state.counterReducer)
  const dispatch = useDispatch()
  const inputRef = useRef()
  const handleAmount = () => {
    if (inputRef.current.value) {
      dispatch(incrementByAmount(+inputRef.current.value))
    } else {
      alert("input valid Amount")
    }
  }
  return (
    <div
  style={{ minHeight: "100vh", backgroundColor: "black", color: "white" }}
  className="d-flex justify-content-center align-items-center px-3"
>
  <div
    style={{
      border: "2px solid white",
      borderRadius: "10px",
    }}
    className="d-flex flex-column justify-content-center align-items-center p-4 w-100"
  >
    {/* Title */}
    <h1 className="mb-3 text-center">Counter App</h1>

    {/* Counter Value */}
    <h1
      className="fw-bold text-center"
      style={{ fontSize: "clamp(40px, 12vw, 100px)" }}
    >
      {count}
    </h1>

    {/* Buttons */}
    <div className="mt-4 d-flex flex-wrap justify-content-center gap-2">
      <button
        onClick={() => dispatch(decrement())}
        className="btn btn-warning text-dark fw-bold px-4"
      >
        DECREMENT
      </button>
      <button
        onClick={() => dispatch(reset())}
        className="btn btn-danger text-light fw-bold px-4"
      >
        RESET
      </button>
      <button
        onClick={() => dispatch(increment())}
        className="btn btn-success text-light fw-bold px-4"
      >
        INCREMENT
      </button>
    </div>

    {/* Input and Increment By Amount */}
    <div className="mt-4 d-flex flex-column flex-sm-row w-100 gap-2">
      <input
        ref={inputRef}
        type="number"
        className="form-control"
        placeholder="Increment Amount"
      />
      <button
        onClick={handleAmount}
        className="btn btn-primary fw-bold"
      >
        INCREMENT BY AMOUNT
      </button>
    </div>
  </div>
</div>

  );
}

export default Counter;
