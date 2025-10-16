import React, { Component } from "react";

export default class TablaMultiplicarv2 extends Component {
    selectNumero = React.createRef();

    generarNumeros = () => {
        for (let i = 1; i <= 5; i++) {
            let aleatorio = parseInt(Math.random() * 50 + 1);
            this.numeroAleatorios.push(aleatorio);
        }
    };

    generarTabla = event => {
        event.preventDefault();
        let resultado = 0;
        //USAR AUXILIAR PQ SINO SE RALLA Y VA UNIENDO
        let aux = [];
        let numeroAmultiplicar = parseInt(this.selectNumero.current.value);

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
    numeroAleatorios = [];
    render() {
        return (
            <div>
                <h1>Tabla de multiplicar V2</h1>
                {this.generarNumeros()}
                <form onSubmit={this.generarTabla}>
                    <label>Seleccione el numero </label>
                    <select ref={this.selectNumero}>
                        {this.numeroAleatorios.map((aleatorio, index) => {
                            return <option key={index}>{aleatorio}</option>;
                        })}
                    </select>
                    <button>Multiplicar</button>
                    <hr />
                    {this.state.numeros.length !== 0 && (
                        <table style={{ margin: "auto", textAlign: "center", border: "2px solid black", borderCollapse: "collapse" }}>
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
                                                {this.selectNumero.current.value} * {index + 1} =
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
