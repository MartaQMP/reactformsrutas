import React, { Component } from "react";

export default class FormSimple extends Component {
    //NECESITAMOS CREAR UNA VARIABLE DE REFERENCIA PARA
    //CADA OBJETO DE FORMULARIO
    cajaNombre = React.createRef();

    peticionFormulario = event => {
        //DETENEMOS EL SUBMIT DEL FORMULARIO
        event.preventDefault();
        console.log("Peticion lista!!!");
        //RECUPERAR EL VALOR DE UN OBJETO React:
        let nombre = this.cajaNombre.current.value;
        console.log(nombre)
    };
    render() {
        return (
            <div>
                <h1>Formulario</h1>
                <form onSubmit={this.peticionFormulario}>
                    <label>Nombre: </label>
                    <input type="text" ref={this.cajaNombre} />
                    <br />
                    <button>Realizar Peticion</button>
                </form>
            </div>
        );
    }
}
