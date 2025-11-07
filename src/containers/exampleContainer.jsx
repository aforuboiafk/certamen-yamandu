import React, { useEffect, useRef, useState } from 'react'
import { Toast } from 'primereact/toast';
import { DataView } from 'primereact/dataview';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import ExampleForm from '../components/exampleComponent'
import { createItem, getItems, deleteItem, deleteAllItems } from '../services/exampleService'

const ExampleContainer = () => {
    const toast = useRef(null);

    // Estado para almacenar la lista de ejemplos creados
    const [examples, setExamples] = useState([]);

    // Cargar los ejemplos desde localStorage al montar el componente
    useEffect(() => {
        setExamples(getItems());
    }, []);

    // Función que maneja la creación de un nuevo ejemplo
    const handleExampleCreate = (example) => {
        // Validar que el nombre no esté vacío
        if (!example.exampleName || example.exampleName.trim() === '') {
            toast.current.show({
                severity: "warn", 
                summary: "Campo vacío", 
                detail: "Por favor ingresa un nombre para el ejemplo",
                life: 3000
            });
            return;
        }

        // Verificar si ya existe un ejemplo con el mismo nombre
        if (examples.find((ex) => ex.exampleName.toLowerCase() === example.exampleName.toLowerCase()) != null) {
            toast.current.show({
                severity: "error", 
                summary: "Ejemplo duplicado", 
                detail: "Ya existe un ejemplo con ese nombre",
                life: 3000
            });
            return;
        }

        // Crear el nuevo ejemplo usando el servicio (se guarda en localStorage)
        createItem(example);

        // Actualizar la lista de ejemplos
        setExamples(getItems());
        
        // Mostrar mensaje de éxito
        toast.current.show({
            severity: "success", 
            summary: "Ejemplo creado", 
            detail: `"${example.exampleName}" ha sido registrado exitosamente`,
            life: 3000
        });
    };

    // Función para eliminar un ejemplo individual
    const handleDeleteExample = (id, name) => {
        confirmDialog({
            message: `¿Estás seguro de eliminar "${name}"?`,
            header: 'Confirmar eliminación',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Sí, eliminar',
            rejectLabel: 'Cancelar',
            accept: () => {
                deleteItem(id);
                setExamples(getItems());
                toast.current.show({
                    severity: "info", 
                    summary: "Ejemplo eliminado", 
                    detail: `"${name}" ha sido eliminado`,
                    life: 3000
                });
            }
        });
    };

    // Función para eliminar todos los ejemplos
    const handleDeleteAll = () => {
        if (examples.length === 0) {
            toast.current.show({
                severity: "warn", 
                summary: "No hay ejemplos", 
                detail: "No hay ejemplos para eliminar",
                life: 3000
            });
            return;
        }

        confirmDialog({
            message: `¿Estás seguro de eliminar TODOS los ${examples.length} ejemplos?`,
            header: 'Confirmar eliminación masiva',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Sí, eliminar todo',
            rejectLabel: 'Cancelar',
            acceptClassName: 'p-button-danger',
            accept: () => {
                deleteAllItems();
                setExamples([]);
                toast.current.show({
                    severity: "warn", 
                    summary: "Todos eliminados", 
                    detail: "Todos los ejemplos han sido eliminados",
                    life: 3000
                });
            }
        });
    };

    // Template para renderizar cada elemento en el DataView
    const itemTemplate = (example) => {
        return (
            <div className="col-12 mb-3">
                <Card 
                    title={example.exampleName} 
                    className="shadow-sm"
                    footer={
                        <div className="d-flex justify-content-end">
                            <Button 
                                icon="pi pi-trash" 
                                label="Eliminar"
                                severity="danger" 
                                size="small"
                                onClick={() => handleDeleteExample(example.id, example.exampleName)}
                            />
                        </div>
                    }
                >
                    <div className="mb-2">
                        <strong>ID:</strong> {example.id}
                    </div>
                    {example.createdAt && (
                        <div className="mb-2">
                            <strong>Creado:</strong> {new Date(example.createdAt).toLocaleString('es-ES')}
                        </div>
                    )}
                    {example.updatedAt && (
                        <div className="mb-2">
                            <strong>Actualizado:</strong> {new Date(example.updatedAt).toLocaleString('es-ES')}
                        </div>
                    )}
                    <small className="text-muted">
                        Este ejemplo está persistido en localStorage
                    </small>
                </Card>
            </div>
        );
    };

    return (
        <>
            <Toast ref={toast}></Toast>
            <ConfirmDialog />
            
            {/* Encabezado del contenedor */}
            <div className="container-fluid mt-4">
                <div className="row mb-4">
                    <div className="col">
                        <h1 className="text-center">Example Container Demo</h1>
                        <p className="text-center text-muted">
                            Demostración de uso del ExampleForm component
                        </p>
                    </div>
                </div>

                {/* Contenido principal */}
                <div className='row mt-3'>
                    <div className="col">
                        <div className="row">
                            {/* Columna izquierda: Formulario */}
                            <div className="col col-md-4">
                                <ExampleForm onCreateExample={handleExampleCreate} />
                                
                                {/* Información adicional */}
                                <Card className="mt-3" title="Instrucciones">
                                    <ul className="mb-0">
                                        <li>Ingresa un nombre en el formulario</li>
                                        <li>Haz clic en "Submit Example"</li>
                                        <li>El nuevo ejemplo aparecerá a la derecha</li>
                                        <li>No se permiten nombres duplicados</li>
                                    </ul>
                                </Card>
                            </div>
                            
                            {/* Columna derecha: Vista de ejemplos */}
                            <div className="col col-md-8">
                                <Card 
                                    title="Lista de Ejemplos" 
                                    className="shadow-sm"
                                    footer={
                                        examples.length > 0 && (
                                            <div className="d-flex justify-content-end">
                                                <Button 
                                                    icon="pi pi-trash" 
                                                    label="Eliminar todos"
                                                    severity="danger" 
                                                    outlined
                                                    onClick={handleDeleteAll}
                                                />
                                            </div>
                                        )
                                    }
                                >
                                    <div className="mb-3 d-flex justify-content-between align-items-center">
                                        <p className="mb-0 text-muted">
                                            Total de ejemplos: <strong>{examples.length}</strong>
                                        </p>
                                        {examples.length > 0 && (
                                            <small className="text-muted">
                                                <i className="pi pi-database me-1"></i>
                                                Datos guardados en localStorage
                                            </small>
                                        )}
                                    </div>
                                    <DataView 
                                        value={examples} 
                                        itemTemplate={itemTemplate}
                                        emptyMessage="No hay ejemplos para mostrar. Crea uno usando el formulario."
                                    />
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ExampleContainer