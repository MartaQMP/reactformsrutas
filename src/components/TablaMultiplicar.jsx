import React, { Component } from "react";

export default class TablaMultiplicar extends Component {
    cajaNumero = React.createRef();

    generarTabla = event => {
        event.preventDefault();
        let resultado = 0;
        //USAR AUXILIAR PQ SINO SE RALLA Y VA UNIENDO
        let aux = [];
        let numeroAmultiplicar = parseInt(this.cajaNumero.current.value);
        for (let i = 1; i <= 10; i++) {
            resultado = numeroAmultiplicar * i;
            aux.push(resultado);
        }
        this.setState({
            numeros: aux,
        });
    };

    state = {
        numeros: [],
    };
    render() {
        return (
            <div>
                <h1>Tabla de multiplicar</h1>
                <form onSubmit={this.generarTabla}>
                    <label>Introduzca el numero </label>
                    <input type="number" ref={this.cajaNumero} />
                    <button>Multiplicar</button>
                    <hr />
                    {this.state.numeros.length !== 0 && (
                        <table style={{margin: "auto", textAlign: "center", border: "2px solid black", borderCollapse: "collapse" }}>
                            <thead>
                                <tr>
                                    <th style={{ border: "1px solid black" }}>Multiplicacion</th>
                                    <th style={{ border: "1px solid black" }}>Resultado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {this.state.numeros.map((numero, index) => {
                                    return (
                                        <tr key={index}>
                                            <td style={{ border: "1px solid black" }}>
                                                {this.cajaNumero.current.value} * {index + 1} =
                                            </td>
                                            <td style={{ border: "1px solid black" }}>{this.state.numeros[index]}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </form>
            </div>
        );
    }
}
