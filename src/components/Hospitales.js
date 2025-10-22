import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global'

export default class Hospitales extends Component {
    url = Global.apiHospitales
    state = {
        hospitales: []
    }
    loadHospitales = () => {
        let request = "webresources/hospitales"
        axios.get(this.url+request).then(response => {
            console.log("Leyendo Hospitales")
            this.setState({
                hospitales: response.data
            })
        })
    }

    componentDidMount = () =>{
        this.loadHospitales();
    }

    render() {
        return (
        <div className="container my-4">
            <div className="card shadow-sm border-primary">
                <div
                    className="card-header text-white d-flex align-items-center"
                    style={{ background: 'linear-gradient(90deg,#0d6efd 0%, #20c997 100%)' }}
                >
                    <h3 className="mb-0 me-2">🏥 Hospitales</h3>
                    <small className="text-white-50">Listado de centros y recursos</small>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className='table table-hover table-striped table-bordered table-sm align-middle mb-0'>
                            <thead className="table-primary">
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Nombre</th>
                                    <th scope="col">Dirección</th>
                                    <th scope="col">Teléfono</th>
                                    <th scope="col">Camas</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.hospitales.map((hospital,index)=>{
                                        const camasClass = hospital.camas >= 100 ? 'bg-success' : (hospital.camas >= 50 ? 'bg-warning text-dark' : 'bg-danger');
                                        return(
                                            <tr key={index}>
                                                <td className="fw-bold">{hospital.idhospital}</td>
                                                <td>{hospital.nombre}</td>
                                                <td>{hospital.direccion}</td>
                                                <td>
                                                    <span className="badge bg-info text-dark">
                                                        📞 {hospital.telefono}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`badge ${camasClass} d-inline-flex align-items-center`}>
                                                        🛏️&nbsp; {hospital.camas}
                                                    </span>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-footer text-muted small">
                    Datos obtenidos desde la API de hospitales
                </div>
            </div>
        </div>
        )
    }
}
