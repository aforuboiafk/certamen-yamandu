import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { SelectButton } from "primereact/selectbutton";
import { ListBox } from 'primereact/listbox';
import { Messages } from 'primereact/messages';
import { useState, useRef } from "react";

const FormularioEntrada = ({ onAgregarEntrada }) => {
  const [dia, setDia] = useState("");
  const [tipoPago, setTipoPago] = useState("");
  const [cantidadEntradas, setCantidadEntradas] = useState(0);
  const [ciudad, setCiudad] = useState("");
  const [pelicula, setPelicula] = useState("");
  
  const msgs = useRef(null);

  // Opciones para el dropdown de días
  const diasSemana = [
    { label: "Lunes", value: "Lunes" },
    { label: "Martes", value: "Martes" },
    { label: "Miércoles", value: "Miércoles" },
    { label: "Jueves", value: "Jueves" },
    { label: "Viernes", value: "Viernes" }
  ];

  // Opciones para el SelectButton de tipo de pago
  const tiposPago = [
    { label: "Efectivo", value: "Efectivo" },
    { label: "Tarjeta", value: "Tarjeta" }
  ];

  // Opciones para el ListBox de películas
  const peliculas = [
    { label: "Wifi Ralph", value: "Wifi Ralph" },
    { label: "Dragon Ball Super Broly", value: "Dragon Ball Super Broly" },
    { label: "Cascanueces", value: "Cascanueces" },
    { label: "El Grinch", value: "El Grinch" }
  ];

  const validarFormulario = () => {
    const errores = [];

    if (!dia) {
      errores.push({ severity: 'error', summary: 'Campo requerido', detail: 'Debe seleccionar un día de la semana', sticky: true });
    }

    if (!tipoPago) {
      errores.push({ severity: 'error', summary: 'Campo requerido', detail: 'Debe seleccionar un tipo de pago', sticky: true });
    }

    if (!cantidadEntradas || cantidadEntradas <= 0) {
      errores.push({ severity: 'error', summary: 'Campo inválido', detail: 'La cantidad de entradas debe ser mayor que 0', sticky: true });
    }

    if (!ciudad || !ciudad.trim()) {
      errores.push({ severity: 'error', summary: 'Campo requerido', detail: 'Debe ingresar una ciudad', sticky: true });
    }

    if (!pelicula) {
      errores.push({ severity: 'error', summary: 'Campo requerido', detail: 'Debe seleccionar una película', sticky: true });
    }

    return errores;
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    
    // Limpiar mensajes anteriores
    if (msgs.current) {
      msgs.current.clear();
    }
    
    // Validar formulario
    const errores = validarFormulario();
    
    if (errores.length > 0) {
      // Mostrar errores en el componente Messages
      if (msgs.current) {
        msgs.current.show(errores);
      }
      return;
    }


    const nuevaEntrada = {
      dia,
      tipoPago,
      cantidadEntradas,
      ciudad,
      pelicula
    };

    console.log("Entrada creada:", nuevaEntrada);
    
    // Llamar a la función del container que persiste en localStorage y muestra Toast
    if (onAgregarEntrada) {
      onAgregarEntrada(nuevaEntrada);
    }

    // Limpiar formulario después de envío exitoso
    setDia("");
    setTipoPago("");
    setCantidadEntradas(0);
    setCiudad("");
    setPelicula("");
  };

  return (
    <form onSubmit={manejarEnvio} className="p-fluid bg-light p-4 rounded shadow text-dark">
      
      
      <div className="form-group">
        <label htmlFor="dia">Día de la Semana *</label>
        <Dropdown
          id="dia"
          value={dia}
          onChange={(e) => setDia(e.value)}
          options={diasSemana}
          placeholder="Seleccione un día"
        />
      </div>

      <div className="form-group">
        <label htmlFor="tipoPago">Tipo de Pago *</label>
        <SelectButton
          id="tipoPago"
          value={tipoPago}
          onChange={(e) => setTipoPago(e.value)}
          options={tiposPago}
        />
      </div>

      <div className="form-group">
        <label htmlFor="cantidadEntradas">Cantidad de Entradas *</label>
        <InputNumber
          id="cantidadEntradas"
          value={cantidadEntradas}
          onValueChange={(e) => setCantidadEntradas(e.value)}
          mode="decimal"
          min={1}
          showButtons
          placeholder="Ingrese cantidad"
        />
      </div>

      <div className="form-group">
        <label htmlFor="ciudad">Ciudad *</label>
        <InputText
          id="ciudad"
          type="text"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          placeholder="Ingrese la ciudad"
        />
      </div>

      <div className="form-group mb-4">
        <label htmlFor="pelicula">Película *</label>
        <ListBox
          id="pelicula"
          value={pelicula}
          onChange={(e) => setPelicula(e.value)}
          options={peliculas}
          placeholder="Seleccione una película"
        />
      </div>

      <Button type="submit" label="Comprar Entrada" icon="pi pi-shopping-cart" />
      <Messages ref={msgs} />
    </form>
    
  );
};

export default FormularioEntrada;