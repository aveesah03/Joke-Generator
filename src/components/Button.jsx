import React from "react";
import './Button.css'

export default function Button(props) {

    return(
        <>
            <button onClick={props.api} >
                Click to get a joke.
            </button>
        </>
    );
}