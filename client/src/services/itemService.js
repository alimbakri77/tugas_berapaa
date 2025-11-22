import api from "./api";

// CREATE ITEM
const createItem = async (itemData) => {
    const response = await api.post("/items", itemData);
    return response.data;
};

// GET ALL ITEMS
const getItems = async () => {
    const response = await api.get("/items");
    return response.data;
};

// GET ITEM BY ID
const getItemById = async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data;
};

// UPDATE ITEM
const updateItem = async (id, itemData) => {
    const response = await api.put(`/items/${id}`, itemData);
    return response.data;
};

// DELETE ITEM
const deleteItem = async (id) => {
    const response = await api.delete(`/items/${id}`);
    return response.data;
};

const itemService = {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
};

export default itemService;
