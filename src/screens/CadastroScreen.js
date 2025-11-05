import { Alert, Button, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import React, {useEffect, useState, } from "react";
import { criarProduto } from "../service/ProdutosService";
import { criarUsuario } from "../service/UsuarioService";


export default function CadastroScreen() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");

 useEffect(() => {
  if (cep.length === 8) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then((response) => response.json())
      .then((data) => {
        if (!data.erro) {
          setLogradouro(data.logradouro || "");
          setBairro(data.bairro || "");
          setCidade(data.localidade || "");
          setUf(data.uf || "");
        } else {
          Platform.OS === "web"
            ? window.alert("CEP não encontrado.")
            : Alert.alert("Erro!", "CEP não encontrado.");
        }
      }) // <-- Fecha o .then do fetch
      .catch((error) => {
        console.error("Erro ao buscar o CEP:", error);
        Platform.OS === "web"
          ? window.alert("Erro ao buscar o CEP. Tente novamente.")
          : Alert.alert("Erro!", "Erro ao buscar o CEP. Tente novamente.");
      });
  }
}, [cep]);



    const handlerCadastro = async () =>{
      if (nome==="" || preco==="" || descricao===""){
        Platform.OS ==="web"
        ? window.alert("Por favor, preencha todos os campos.")
        :Alert.alert("Erro!", "Por favor, preencha todos os campos.");
        return;
      }

      const precoConvertido = parseFloat(preco);
      if (isNaN(precoConvertido)){
        Platform.OS ==="web"
        ? window.alert("Digite um preço válido.")
        :Alert.alert("Erro!", "Digite um preço válido.");
        return;
    }

    const novo={
      nome,
      preco: precoConvertido,
      descricao,
    };

   try {
      const id = await criarUsuario(novo);
    Platform.OS ==="web"
    ? window.alert("Produto cadastrado com sucesso!")
    :Alert.alert("Sucesso!", "Produto cadastrado com sucesso!");

    setNome("");
    setPreco("");
    setDescricao("");

   }catch (error){ 
    console.error("Erro ao cadastrar produto", error);
     Platform.OS ==="web"
    ? window.alert("Erro ao cadastrar produto. Tente novamente")
    :Alert.alert("Erro!", "Erro ao cadastrar produto. Tente novamente");
   }
  };
    return (

      <View  style={styles.container}>
        <Text style={styles.styleText}>Nome do Produto</Text>
        <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite o nome do produto"
        />

        <Text style={styles.styleText}>Descrição</Text>
        <TextInput
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Detalhes do Produto" 
        multiline
        />

        <Text style={styles.styleText}>Preço</Text>
        <TextInput
        style={styles.input}
        value={preco}
        onChangeText={setPreco}
        placeholder="Preço do produto"
        />

        <Button title="Cadastrar" onPress={handlerCadastro}/>
      
      </View>
    );
  }

  const styles = StyleSheet.create({
    container:{
      padding: 20,
      flex: 1,
      backgroundColor: "#f0f0f0"
    },
    styleText:{
      marginBottom: 5,
      marginTop: 15
    },
    input:{
      height:40,
      borderColor: "gray",
      borderWidth: 1,
      paddingHorizontal:10,
      marginBottom:10,
      borderRadius: 5
    },
  });