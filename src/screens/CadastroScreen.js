import { 
  Alert, 
  Button, 
  Platform, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TextInput 
} from "react-native";
import React, { useEffect, useState } from "react";
import { criarUsuario } from "../service/UsuarioService"; 

export default function CadastroScreen() {
  // Estados dos campos
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");

  // -----------------------------
  // 🔹 useEffect: busca endereço pelo CEP
  // -----------------------------
useEffect(() => {
  let cancelado = false;

  if (cep.length === 8) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (cancelado) return;
        if (!data.erro) {
          setLogradouro(data.logradouro || "");
          setBairro(data.bairro || "");
          setCidade(data.localidade || "");
          setUf(data.uf || "");
        } else {
          setLogradouro("");
          setBairro("");
          setCidade("");
          setUf("");
          Platform.OS === "web"
            ? window.alert("CEP não encontrado.")
            : Alert.alert("Erro!", "CEP não encontrado.");
        }
      })
      .catch((error) => {
        if (cancelado) return;
        console.error("Erro ao buscar o CEP:", error);
        Platform.OS === "web"
          ? window.alert("Erro ao buscar o CEP. Tente novamente.")
          : Alert.alert("Erro!", "Erro ao buscar o CEP. Tente novamente.");
      });
  }

  // ✅ cleanup
  return () => {
    cancelado = true;
  };
}, [cep]);


    const handlerCadastro = async () => {
    // Validação dos campos obrigatórios
    if (!nome || !telefone || !cpf || !cep) {
      Platform.OS === "web"
        ? window.alert("Por favor, preencha os campos obrigatórios (nome, telefone, CPF e CEP).")
        : Alert.alert("Erro!", "Por favor, preencha os campos obrigatórios (nome, telefone, CPF e CEP).");
      return;
    }

    // Monta o objeto do usuário
    const novo = {
      nome,
      telefone,
      cpf,
      cep,
      logradouro,
      bairro,
      cidade,
      uf,
    };

    try {
      // Cria o usuário no Firebase
      const id = await criarUsuario(novo);

      Platform.OS === "web"
        ? window.alert("Usuário cadastrado com sucesso!")
        : Alert.alert("Sucesso!", "Usuário cadastrado com sucesso!");

      // Limpa os campos após o cadastro
      setNome("");
      setTelefone("");
      setCpf("");
      setCep("");
      setLogradouro("");
      setBairro("");
      setCidade("");
      setUf("");
    } catch (error) {
      console.error("🔥 Erro detalhado ao cadastrar usuário:", error);
      Platform.OS === "web"
        ? window.alert("Erro ao cadastrar usuário. Tente novamente.")
        : Alert.alert("Erro!", "Erro ao cadastrar usuário. Tente novamente.");
    }
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Cadastro de Usuário</Text>

      <Text style={styles.label}>Nome Completo</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite o nome completo"
      />

      <Text style={styles.label}>Telefone</Text>
      <TextInput
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
        placeholder="Digite o telefone"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>CPF</Text>
      <TextInput
        style={styles.input}
        value={cpf}
        onChangeText={setCpf}
        placeholder="Digite o CPF"
        keyboardType="numeric"
      />

      <Text style={styles.label}>CEP</Text>
      <TextInput
        style={styles.input}
        value={cep}
        onChangeText={setCep}
        placeholder="Digite o CEP"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Logradouro</Text>
      <TextInput
        style={styles.input}
        value={logradouro}
        onChangeText={setLogradouro}
        placeholder="Rua / Avenida"
      />

      <Text style={styles.label}>Bairro</Text>
      <TextInput
        style={styles.input}
        value={bairro}
        onChangeText={setBairro}
        placeholder="Bairro"
      />

      <Text style={styles.label}>Cidade</Text>
      <TextInput
        style={styles.input}
        value={cidade}
        onChangeText={setCidade}
        placeholder="Cidade"
      />

      <Text style={styles.label}>UF</Text>
      <TextInput
        style={styles.input}
        value={uf}
        onChangeText={setUf}
        placeholder="UF"
        maxLength={2}
      />

      <Button title="Cadastrar" onPress={handlerCadastro} />
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f0f0",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    marginBottom: 5,
    marginTop: 10,
    fontWeight: "bold",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
});
