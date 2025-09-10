import React from "react";

const Footer: React.FC = () => {
    return (
        <footer
            style={{
                background: "#111",
                color: "#fff",
                padding: "20px 16px",
                textAlign: "center",
                fontFamily: "sans-serif",
                marginTop: "auto",
            }}
        >
            <p style={{ margin: 0 }}>© 2025 My Recipe App. All rights reserved.</p>
            <div style={{ marginTop: "8px", display: "flex", justifyContent: "center", gap: "12px" }}>
                <a href="#" style={{ color: "#fff", textDecoration: "none" }}>About</a>
                <a href="#" style={{ color: "#fff", textDecoration: "none" }}>Contact</a>
                <a href="#" style={{ color: "#fff", textDecoration: "none" }}>Privacy</a>
            </div>
        </footer>
    );
};

export default Footer;
