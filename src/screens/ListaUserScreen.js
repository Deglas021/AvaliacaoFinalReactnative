import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import {subscribeUsuarios} from "../service/UsuarioService";

export default function ListaUserScreen() {
  const navigation =useNavigation();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(()=>{
  const unsubscribe = subscribeUsuarios((itens) =>{
    setUsuarios(itens);
    setLoading(false);
  }, (err) =>{
    console.error(err);
    setLoading(false);
});
return () => unsubscribe();
}, []);

  const renderItem =({item}) =>(
    <TouchableOpacity
    style = {styles.itemContainer}
    onPress={()=>{navigation.navigate('Detalhes', {idPUsuario:item.id}); }}
    >
      <Text style={styles.nome}>Nome: {item.nome}</Text>
      <Text style={styles.telefone}>Telefone: {item.telefone}</Text>
      <Text style={styles.cpf}>CPF: {item.cpf}</Text>
      <Text style={styles.cep}>CEP: {item.cep}</Text>
      <Text style={styles.logradouro}>Logradouro: {item.logradouro}</Text>
      <Text style={styles.bairro}>Bairro: {item.bairro}</Text>
      <Text style={styles.cidade}>Cidade: {item.cidade}</Text>
      <Text style={styles.uf}>UF: {item.uf}</Text>
    </TouchableOpacity>
  );

  if (loading) return<ActivityIndicator style={{flex:1}} size = "large"/>;
      return (
      <View style={styles.container}>
        <Text style={styles.title}>Meus usuarios</Text>
        {usuarios.length >0?(
          <FlatList
          data={usuarios}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}   
          />
        ):(
          <Text style={styles.noData}>Nenhum usuario cadastrado!</Text>     
       )}
   
      </View>
    );
  }
  const styles = StyleSheet.create({
    container:{
      flex: 1,
      padding: 10,
      backgroundColor: '#f0f0f0'
    },
    title:{
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 10,
      textAlign: 'center'
    },
    itemContainer:{
      backgroundColor: '#fff',
      padding: 15,
      marginBottom: 10,
      borderRadius: 5,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3
    },
    nome:{
      fontSize: 18,
      fontWeight: 'bold'
    },
    telefone:{
      fontSize: 16,
      marginTop: 5
    },
    cpf:{
      fontSize: 16,
      marginTop: 5
    },
    cep:{
      fontSize: 16,
      marginTop: 5
    },
    logradouro:{
      fontSize: 16,
      marginTop: 5
    },
    bairro:{
      fontSize: 16,
      marginTop: 5
    },
    cidade:{
      fontSize: 16,
      marginTop: 5
    },
    uf:{
      fontSize: 16,
      marginTop: 5
    },
    noData:{
      fontSize: 18,
      textAlign: 'center',
      marginTop: 20
    }

    });

