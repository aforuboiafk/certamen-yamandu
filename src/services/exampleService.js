const localKey = "items_data";

const createItem = (item) => {
    let lista = [];
    const data = localStorage.getItem(localKey);
    if(data != null){
        lista = JSON.parse(data);
    }
    const newItem = {
        id: Date.now(),
        ...item,
        createdAt: new Date().toISOString()
    };
    lista = [...lista, newItem];
    localStorage.setItem(localKey, JSON.stringify(lista));
    return newItem;
}

const getItems = () => {
    const data = localStorage.getItem(localKey);
    if(data != null){
        return JSON.parse(data);
    }
    return [];
}

const getItemById = (id) => {
    const items = getItems();
    return items.find(item => item.id === id);
}

const updateItem = (id, updatedData) => {
    let items = getItems();
    items = items.map(item => 
        item.id === id ? { ...item, ...updatedData, updatedAt: new Date().toISOString() } : item
    );
    localStorage.setItem(localKey, JSON.stringify(items));
    return items.find(item => item.id === id);
}

const deleteItem = (id) => {
    let items = getItems();
    items = items.filter(item => item.id !== id);
    localStorage.setItem(localKey, JSON.stringify(items));
}

const deleteAllItems = () => {
    localStorage.removeItem(localKey);
}

export { createItem, getItems, getItemById, updateItem, deleteItem, deleteAllItems };