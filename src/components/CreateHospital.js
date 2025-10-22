import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global'
import { Navigate } from 'react-router-dom';

export default class CreateHospital extends Component {
    url = Global.apiHospitales;

    cajaId = React.createRef();
    cajaNombre = React.createRef();
    cajaDireccion = React.createRef();
    cajaTelefono = React.createRef();
    cajaCamas = React.createRef();

    insertHospital = (event) => {
        event.preventDefault();
        let request = "webresources/hospitales/post";
        //Debemos respetar los tipos de datos del json

        let hospital = {
            idhospital : parseInt(this.cajaId.current.value),
            nombre: this.cajaNombre.current.value,
            direccion: this.cajaDireccion.current.value,
            telefono: this.cajaTelefono.current.value,
            camas: parseInt(this.cajaCamas.current.value)
        }

        axios.post(this.url+request,hospital).then(response => {
            this.setState({
                mensaje:"Hospital insertado: " + hospital.nombre,
                status: true
            })
        })
    }

    state = {
        mensaje: "",
        status: false
    }

    render() {
        return (
        <div>
            {
                this.state.status == true &&
                <Navigate to="/hospitales"/>
            }
            <h1 style={{color:"darkgreen"}}>Create Hospital</h1>
            <h3 style={{color:"green"}}>
                {this.state.mensaje}
            </h3>
            <form>
                <label>Id Hospital: </label>
                <input type='text' ref={this.cajaId} className='form-control'></input>
                <label>Nombre: </label>
                <input type='text' ref={this.cajaNombre} className='form-control'></input>
                <label>Direccion: </label>
                <input type='text' ref={this.cajaDireccion} className='form-control'></input>
                <label>Telefono: </label>
                <input type='text' ref={this.cajaTelefono} className='form-control'></input>
                <label>Camas: </label>
                <input type='text' ref={this.cajaCamas} className='form-control'></input>
                <br/>
                <button className='btn btn-success' onClick={this.insertHospital}>Nuevo Hospital</button>
            </form>
        </div>
        )
    }
}
