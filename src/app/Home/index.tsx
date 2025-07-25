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
    setDescription("");
    await itemsStorage.add(newItem)
    await getItems()
  }


  async function getItems() {
    try {
      const response = await itemsStorage.getByStatus(filter);
      setItems(response);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os itens.");
    }
  }

  useEffect(() => {
    getItems();
  }, [filter]);


  return (
    <View style={styles.container}>
      <Image source={require("@assets/logo.png")} style={styles.logo} />
      <View style={styles.form}>
        <Input
          placeholder="Digite algo ..."
          onChangeText={setDescription}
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
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => console.log("remover")}
              onStatus={() => console.log("mudar o status")}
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