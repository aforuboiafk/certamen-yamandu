import React, { useState, useEffect, useRef } from 'react';
import { Toast } from 'primereact/toast';
import BarraSuperior from '../components/barraSuperior';
import FormularioEntrada from '../components/formularioEntrada';
import EntradasTable from '../components/entradasTable';
import { crearEntrada, obtenerEntradas} from '../services/entradaService';

const EntradaContainer = () => {
    const [entradas, setEntradas] = useState([]);
    const toast = useRef(null);

    // Cargar entradas al montar el componente
    useEffect(() => {
        cargarEntradas();
    }, []);

    const cargarEntradas = () => {
        const entradasCargadas = obtenerEntradas();
        setEntradas(entradasCargadas);
    };

    const agregarEntrada = (nuevaEntrada) => {
        if(entradas.find((e) => 
            e.pelicula.toLowerCase() === nuevaEntrada.pelicula.toLowerCase() && e.dia === nuevaEntrada.dia)){
            toast.current.show({ severity: "error", summary: "Entrada duplicada", sticky: true });
            return;
        }

        crearEntrada(nuevaEntrada);
        cargarEntradas();
        toast.current.show({ severity: "success", summary: "Entrada agregada", sticky: true });
    };



    return (
        <div className="bg-dark min-vh-100">
            <Toast ref={toast} />
            <BarraSuperior />
            <div className='container'>
                <div className="row mt-5">
                        <div className="col">
                            <FormularioEntrada onAgregarEntrada={agregarEntrada}></FormularioEntrada>
                        </div>
                        <div className="col mt-4">
                            <EntradasTable 
                                entradas={entradas} 
                                />
                        </div>
                </div>
            </div>
        </div>
    );
};

export default EntradaContainer;