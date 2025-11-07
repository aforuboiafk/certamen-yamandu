const localKey = "entradas_data";

const crearEntrada = (entrada) => {
    let lista = [];
    const data = localStorage.getItem(localKey);
    if (data) {
        lista = JSON.parse(data);
    }
    lista.push(entrada);
    localStorage.setItem(localKey, JSON.stringify(lista));
};
const obtenerEntradas = () => {
    const data = localStorage.getItem(localKey);
    if (data) {
        return JSON.parse(data);
    }
    return [];
};


export { crearEntrada, obtenerEntradas  };