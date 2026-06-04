import React, { useState } from "react";

const TrafficLight = () => {

    const [color, setColor] = useState("red");

    const turnRed = () => {
        setColor("red");
    };
    const turnYellow = () => {
        setColor("yellow");
    };
    const turnGreen = () => {
        setColor("green");
    };
    const changeColor = () => {
        if (color === "red") {
            setColor("green");
        } else if (color === "green") {
            setColor("yellow");
        } else if (color === "yellow") {
            setColor("red");
        }
    }


    return (
        <div className="traffic-light">
            <button
                className={color === "red" ? "light red glow" : "light red"}
                onClick={turnRed}>
            </button>

            <button
                className={color === "yellow" ? "light yellow glow" : "light yellow"}
                onClick={turnYellow}>
            </button>

            <button
                className={color === "green" ? "light green glow" : "light green"}
                onClick={turnGreen}>
            </button>
            <button className="btn btn-primary mt-4" onClick={changeColor}>
                change Color
            </button>
        </div>
    );
};
export default TrafficLight;
