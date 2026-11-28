
import React from "react";

function Card({ children }) {
    return (
        <div style={{
            maxWidth: "400px",
            margin: "50px auto",
            padding: "30px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            fontFamily: "Arial, sans-serif"
        }}>
            <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
                Registration Form
            </h2>

            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px"
            }}>
                {children}
            </div>
        </div>
    );
}

export default Card;
