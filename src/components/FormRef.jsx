import React, { useRef } from "react";
import Card from "./Card";

function FormRef() {

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmPasswordRef = useRef(null);

    function handleSubmit(e) {
        e.preventDefault();

        console.log(nameRef.current.value);
        console.log(emailRef.current.value);
        console.log(passwordRef.current.value);
        console.log(confirmPasswordRef.current.value);
    }

    return (
        <Card>
            <form id="info-form" onSubmit={handleSubmit}>

                <input
                    type="text"
                    id="full_name"
                    ref={nameRef}
                    placeholder="Full Name"
                />

                <input
                    type="email"
                    id="email"
                    ref={emailRef}
                    placeholder="Email"
                />

                <input
                    type="password"
                    id="password"
                    ref={passwordRef}
                    placeholder="Password"
                />

                <input
                    type="password"
                    id="password_confirmation"
                    ref={confirmPasswordRef}
                    placeholder="Confirm Password"
                />

                <button type="submit">Submit</button>

            </form>
        </Card>
    );
}

export default FormRef;
