import React, { Component } from "react";

export default class SelecionMultiple extends Component {
    selectMultiple = React.createRef();

    mostrarSeleccionados = event => {
        event.preventDefault();
        let opciones = this.selectMultiple.current.options;
        let data = "";
        //DEBEMOS RECORRER TODAS LAS OPCIONES
        //DENTRO DE CADA OPTION INDIVIDUAL TENEMOS UN ATRIBUTO LLAMADO selected
        // PARA AVERIGUAR SI EL ELEMENTO ESTA SELECCIONADO
        for (var option of opciones) {
            if (option.selected === true) {
                console.log(option.value);
                data += option.value + " ";
            }
        }
        this.setState({
            seleccionados: data,
        });
    };

    state = {
        seleccionados: "",
    };

    render() {
        return (
            <div>
                <h1>Seleccion Multiple</h1>
                <h2 style={{ color: "blueviolet" }}>{this.state.seleccionados}</h2>
                <form onSubmit={this.mostrarSeleccionados}>
                    <label>Seleccione varios elementos: </label>
                    <select size="5" multiple ref={this.selectMultiple}>
                        <option>Elemento 1</option>
                        <option>Elemento 2</option>
                        <option>Elemento 3</option>
                        <option>Elemento 4</option>
                        <option>Elemento 5</option>
                    </select>
                    <button>Mostrar seleccionados</button>
                </form>
            </div>
        );
    }
}
