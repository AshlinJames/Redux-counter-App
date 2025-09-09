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
      style={{ height: "100vh", backgroundColor: "black", color: "white" }}
      className="d-flex justify-content-center align-items-center"
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          border: "2px solid white",
          borderRadius: "10px",
          padding: "30px",
          minWidth: "400px",
        }}
      >
        {/* Title */}
        <h1 className="mb-3">Counter App</h1>

        {/* Counter Value */}
        <h1 style={{ fontSize: "100px" }}>{count}</h1>

        {/* Buttons */}
        <div className="mt-4">
          <button onClick={() => dispatch(decrement())} className="btn btn-warning text-dark fw-bold px-4">
            DECREMENT
          </button>
          <button onClick={() => dispatch(reset())} className="btn btn-danger text-light fw-bold px-4 ms-2">
            RESET
          </button>
          <button onClick={() => dispatch(increment())} className="btn btn-success text-light fw-bold px-4 ms-2">
            INCREMENT
          </button>
        </div>

        {/* Input and Increment By Amount */}
        <div className="mt-4 d-flex">
          <input ref={inputRef}
            type="text"
            className="form-control"
            placeholder="Incremented Counter Amount"
            style={{ width: "250px" }}
          />
          <button onClick={handleAmount } className="btn btn-primary fw-bold ms-2">
            INCREMENT BY AMOUNT
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
