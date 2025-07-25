import {
  View,
  Image,
  TouchableOpacity,
  Text,
  FlatList,
  Alert
} from "react-native";
import {
  useState,
  useEffect
} from "react";

import { Input } from "@components/Input";
import { Button } from "@components/Button";
import { styles } from "./styles";
import { Filter } from "@components/Filter";
import { FilterStatus } from "../../types/FilterStatus";
import { Item } from "@components/Item";
import {
  itemsStorage,
  ItemStorage
} from "@storage/itemStorage";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

export default function Home() {

  const [filter, setFilter] = useState(FilterStatus.PENDING);
  const [description, setDescription] = useState("");
  const [items, setItems] = useState<any[]>([]);

  async function handleAdd() {

    if (!description.trim()) {
      return Alert.alert("Erro", "Informe um item para continuar!");
    }

    const itemExists = items.some(item => item.description.toLowerCase() === description.toLowerCase());

    if (itemExists) {
      return Alert.alert("Erro", "Este item já existe na lista!");
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      description,
      status: FilterStatus.PENDING
    };
    await itemsStorage.add(newItem);
    await itemsByStatus()
    
    Alert.alert("Sucesso", `Adicionado ${description}!`);
    setFilter(FilterStatus.PENDING);
    setDescription("");
  }

  async function handleRemove(id: string){
    try {
      await itemsStorage.remove(id);
      await itemsByStatus();
      Alert.alert("Sucesso", "Item removido com sucesso!");
    } catch (error) {
      console.error("Error removing item:", error);
      Alert.alert("Erro", "Não foi possível remover o item.");
    }
  }

  function handleClear() {
    Alert.alert("Limpar", "Deseja limpar todos os itens?", [
      {
        text: "Não",
        style: "cancel"
      },
      {
        text: "Sim",
        onPress: async () => onClear()
      }
    ]);
  }

  async function onClear() {
    try {
      await itemsStorage.clear();
      setItems([]);
      Alert.alert("Sucesso", "Todos os itens foram removidos.");
    } catch (error) {
      console.error("Error clearing items:", error);
      Alert.alert("Erro", "Não foi possível limpar os itens.");
    }
  }

  async function handleToggleItemStatus(id: string): Promise<void> {
    try {
      const updatedItems = await itemsStorage.toggleStatus(id);
      setItems(updatedItems);
      Alert.alert("Sucesso", "Status atualizado com sucesso!");
      itemsByStatus();
    } catch (error) {
      console.error("Error updating item status:", error);
      Alert.alert("Erro", "Não foi possível atualizar o status do item.");
      throw error;
    }
  }

  async function itemsByStatus() {
    try {
      const response = await itemsStorage.getByStatus(filter);
      setItems(response);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os itens.");
    }
  }

  useEffect(() => {
    itemsByStatus();
  }, [filter]);


  return (
    <View style={styles.container}>
      <Image source={require("@assets/logo.png")} style={styles.logo} />
      <View style={styles.form}>
        <Input
          placeholder="Digite algo ..."
          onChangeText={setDescription}
          value={description}
          autoCorrect={false}
          autoCapitalize="none"
        />
        <Button title="Adicionar" onPress={handleAdd} />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          {
            FILTER_STATUS.map((status) => (
              <Filter
                key={status}
                status={status}
                isActive={filter === status}
                onPress={() => setFilter(status)}
              />
            ))
          }
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => handleRemove(item.id)}
              onStatus={() => handleToggleItemStatus(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => <Text style={styles.emptyText}>Nenhum item aqui.</Text>}
        />
      </View>
    </View>
  );
}