import React, { Component } from "react";

export default class MenuRutas extends Component {
    render() {
        return (
            <div>
                <nav style={{ backgroundColor: "grey", paddingBottom: "20px" }}>
                    <a href="/" style={{ padding: "20px", color: "white" }}>
                        Home
                    </a>
                    <a href="/formsimple" style={{  padding: "20px", color: "white" }}>
                        Form Simple
                    </a>
                    <a href="/cine" style={{ padding: "20px", color: "white" }}>
                        Cine
                    </a>
                    <a href="/musica" style={{ padding: "20px", color: "white" }}>
                        Musica
                    </a>
                </nav>
            </div>
        );
    }
}
