import AsyncStorage from "@react-native-async-storage/async-storage";
import { FilterStatus } from "../types/FilterStatus";
import { Item } from "@components/Item";

const ITEMS_STORAGE_KEY = "@comprar:items";

export type ItemStorage = {
    id: string
    status: FilterStatus
    description: string
}

async function get(): Promise<ItemStorage[]> {
    try {
        const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);
        return storage ? JSON.parse(storage) : [];
    } catch (error) {
        throw new Error("GET_ITEMS: " + error)
    }
}

async function getByStatus(status: FilterStatus): Promise<ItemStorage[]> {
    try {
        const items = await get();
        return items.filter(item => item.status === status);
    } catch (error) {
        throw new Error("GET_ITEMS_BY_STATUS: " + error);
    }
}

async function save(items: ItemStorage[]): Promise<void>{
    try{
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items))
    }catch(error){
        throw new Error("ITEMS_SAVE: " + error)
    }
}

async function add(newItem: ItemStorage): Promise<ItemStorage[]>{
    const items = await get()
    const updateItems = [...items, newItem]

    await save(updateItems)

    return updateItems
}

async function remove(id:string): Promise<void>{
    const items = await get()
    const updateItems = items.filter((Item) => Item.id !== id)

    await save(updateItems)
}

async function clear(): Promise<void>   {
    try {
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY);
    } catch (error) {
        throw new Error("ITEMS_CLEAR: " + error);
    }
}

async function toggleStatus(id: string): Promise<ItemStorage[]> {
    const items = await get();
    const itemIndex = items.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        throw new Error("Item not found");
    }

    const updatedItem = {
        ...items[itemIndex],
        status: items[itemIndex].status === FilterStatus.PENDING ? FilterStatus.DONE : FilterStatus.PENDING
    };

    const updatedItems = [...items];
    updatedItems[itemIndex] = updatedItem;

    await save(updatedItems);
    return updatedItems;
}

export const itemsStorage = {
    get,
    getByStatus,
    add,
    remove,
    clear,
    toggleStatus,
};
