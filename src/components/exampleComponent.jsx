import React, { useState } from 'react'
import { Panel } from 'primereact/panel';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
// Componente de formulario de ejemplo para demostración
// Recibe una función callback onCreateExample que se ejecuta al enviar el formulario
function ExampleForm({onCreateExample = (example) => {}}) {

    // Estado local para almacenar el nombre del ejemplo ingresado por el usuario
    const [exampleName, setExampleName] = useState("");
    
    // Función que se ejecuta al hacer clic en el botón de envío
    // Crea un objeto con los datos del formulario y llama a la función callback
    const handleClick = () => {
        const example = {exampleName};
        onCreateExample(example);
    };

    return (
        // Panel contenedor con título que indica que es un formulario de ejemplo
        <Panel header="Example Form - Demo">
            {/* Contenedor del campo de entrada con margen y diseño vertical */}
            <div className="mb-3 d-flex flex-column">
                {/* Etiqueta descriptiva del campo de entrada */}
                <label htmlFor="example-name-txt">Example Name</label>
                {/* Campo de texto controlado que actualiza el estado al cambiar */}
                <InputText 
                    id="example-name-txt"
                    value={exampleName}
                    onChange={(e) => setExampleName(e.target.value)}
                    aria-describedby="example-name-help" 
                    placeholder="Enter example name"
                />
                {/* Texto de ayuda que explica el propósito del campo */}
                <small id="example-name-help">
                    This is an example input field for demonstration purposes
                </small>
            </div>
            {/* Contenedor del botón de envío */}
            <div className="mb-3 mt-2">
                {/* Botón que ejecuta handleClick al hacer clic */}
                <Button 
                    onClick={handleClick} 
                    label='Submit Example' 
                    severity='info' 
                />
            </div>
        </Panel>
    )
}

// Exporta el componente para poder usarlo en otras partes de la aplicación
export default ExampleForm