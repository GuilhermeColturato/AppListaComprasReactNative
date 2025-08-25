import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { FAB } from "react-native-paper";

export default function Index() {
  const [produto, setProduto] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [lista, setLista] = useState<{ id: string; produto: string; quantidade: string }[]>([]);
  const [mostrarForm, setMostrarForm] = useState(false);

  const salvarItem = () => {
    if (produto && quantidade) {
      setLista([...lista, { id: Date.now().toString(), produto, quantidade }]);
      setProduto("");
      setQuantidade("");
      setMostrarForm(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Compras</Text>

      {mostrarForm && (
        <View style={styles.form}>
          <TextInput
            placeholder="Produto"
            value={produto}
            onChangeText={setProduto}
            style={styles.input}
          />
          <TextInput
            placeholder="Quantidade"
            value={quantidade}
            onChangeText={setQuantidade}
            style={styles.input}
          />

          <View style={styles.botoes}>
            <TouchableOpacity
              style={[styles.botao, styles.cancelar]}
              onPress={() => setMostrarForm(false)}
            >
              <Text style={styles.textoBotao}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, styles.salvar]} onPress={salvarItem}>
              <Text style={styles.textoBotao}>Salvar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Text style={styles.item}>
            {index + 1} - {item.produto} - {item.quantidade}
          </Text>
        )}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setMostrarForm(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  form: {
    marginBottom: 20,
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  botao: {
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: "center",
    marginHorizontal: 5,
  },
  cancelar: {
    backgroundColor: "#ccc",
  },
  salvar: {
    backgroundColor: "#4CAF50",
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  item: {
    fontSize: 16,
    marginTop: 10,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#3f51b5",
  },
});
