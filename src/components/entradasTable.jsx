import React, { useState } from 'react'

import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';

        
function EntradasTable({entradas}) {
    const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
    
    const filtrarEntradas = () => {
        if (!peliculaSeleccionada) {
            return entradas;
        }
        return entradas.filter(e => e.pelicula === peliculaSeleccionada);
        
    };

    const valorTemplate = (entrada) => {
        return entrada.cantidadEntradas * 5000;
    };

    // Obtener películas únicas para el dropdown
    const obtenerPeliculas = () => {
        const peliculasUnicas = [...new Set(entradas.map(e => e.pelicula))];
        return peliculasUnicas.map(p => ({ label: p, value: p }));
    };

    return (
        <div>
            <div className="mb-3 ">
                <label htmlFor="filtroPelicula" className="block mb-2">Filtrar por Película</label>
                <Dropdown 
                    id="filtroPelicula"
                    value={peliculaSeleccionada} 
                    options={obtenerPeliculas()} 
                    onChange={(e) => setPeliculaSeleccionada(e.value)} 
                    placeholder="Todas las películas"
                    showClear
                />
            </div>

            <div className='bg-info'>
                <DataTable 
                    value={filtrarEntradas()} 
                    tableStyle={{ minWidth: '50rem' }}
                    >
                    <Column field="dia" header="Día" sortable></Column>
                    <Column field="pelicula" header="Película" sortable></Column>
                    <Column field="cantidadEntradas" header="Cantidad de Entradas" sortable></Column>
                    <Column field="valorPagar" header="Valor a Pagar" sortable body={valorTemplate}></Column>
                </DataTable>
            </div>
        </div>
    )
}

export default EntradasTable