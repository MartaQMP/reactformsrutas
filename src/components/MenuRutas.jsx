import React, { Component } from "react";

export default class MenuRutas extends Component {
    render() {
        return (
            <div>
                <nav style={{ backgroundColor: "grey", paddingBottom: "20px" }}>
                    <a href="/" style={{ color: "white" }}>
                        Home
                    </a>
                    <a href="/formsimple" style={{color: "white" }}>
                        Form Simple
                    </a>
                    <a href="/cine" style={{ color: "white" }}>
                        Cine
                    </a>
                    <a href="/musica" style={{ color: "white" }}>
                        Musica
                    </a>
                    <a href="/collatz" style={{ color: "white" }}>
                        Collatz
                    </a>
                    <a href="/tablamultiplicar" style={{ color: "white" }}>
                        Tabla Multiplicar
                    </a>
                    <a href="/tablamultiplicarv2" style={{  color: "white" }}>
                        Tabla Multiplicar v2
                    </a>
                    <a href="/seleccionmultiple" style={{  color: "white" }}>
                        Seleccion Multiple
                    </a>
                </nav>
            </div>
        );
    }
}
