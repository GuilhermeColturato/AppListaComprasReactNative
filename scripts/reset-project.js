// App.js
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

const Stack = createStackNavigator();

// Tela de Cadastro
function CadastroScreen({ navigation, route }) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [clientes, setClientes] = useState([]);

  // Quando voltar da tela de lista, mantém cadastros
  React.useEffect(() => {
    if (route.params?.novoCliente) {
      setClientes([...clientes, route.params.novoCliente]);
    }
  }, [route.params?.novoCliente]);

  const adicionarCliente = () => {
    if (nome.trim() && telefone.trim()) {
      const novoCliente = { id: Date.now().toString(), nome, telefone };
      setClientes([...clientes, novoCliente]);
      setNome("");
      setTelefone("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Clientes</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do Cliente"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />

      <Button title="Cadastrar" onPress={adicionarCliente} />

      <View style={{ marginVertical: 15 }}>
        <Button
          title="Explorar Cadastros"
          onPress={() => navigation.navigate("Lista", { clientes })}
        />
      </View>
    </View>
  );
}

// Tela de Listagem
function ListaScreen({ route, navigation }) {
  const { clientes } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clientes Cadastrados</Text>
      {clientes.length === 0 ? (
        <Text>Nenhum cliente cadastrado ainda.</Text>
      ) : (
        <FlatList
          data={clientes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.telefone}>{item.telefone}</Text>
            </View>
          )}
        />
      )}

      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Cadastro">
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="Lista" component={ListaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 2,
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  telefone: {
    fontSize: 16,
    color: "gray",
  },
});
