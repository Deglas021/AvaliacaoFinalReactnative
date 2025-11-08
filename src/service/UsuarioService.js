import {
    collection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebaseConnections";
const usuarioCollection = collection(db, "usuarios");


//Criar produto
export const criarUsuario = async (usuario) =>{
    const payload ={
        nome: usuario.nome,
        telefone: usuario.telefone,
        cpf: usuario.cpf,
        cep: usuario.cep,
        logradouro: usuario.logradouro,
        bairro: usuario.bairro,
        cidade: usuario.cidade,
        uf: usuario.uf,
        createdAt: serverTimestamp()
    };
    const ref = await addDoc(usuarioCollection,payload);
    return ref.id;
};

//ler todos (snapshot em tempo real)
export const subscribeUsuarios = (callback) => {
    const q = query(usuarioCollection, orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot)=>{
        const itens = snapshot.docs.map((d) => ({id: d.id, ...d.data()}));
        callback(itens);
    });
};

//ler todos
export const obterUsuarios = async () => {
    const snap = await getDocs (usuarioCollection);
    return snap.docs.map((d) => ({id: d.id, ...d.data()}));
};

//ler um por id
export const obterUsuariosPorId = async (id) =>{
    const docRef = doc(db, "usuarios", id);
    const d = await getDoc(docRef);
    if (!d.exists()) return null;
    return {id: d.id, ...d.data()};
};

//Atualizar
export const atualizarUsuario = async (id, dados) =>{
    const docRef = doc(db, "usuarios", id);
    await updateDoc(docRef, { ...dados, updatedAt: serverTimestamp()});
};

//deletar
export const deletarUsuario = async (id) => {
    const docRef = doc(db, "usuarios", id);
    await deleteDoc(docRef);
};


//Correções feitas
//linha 32  const q = query(produtosCollection, orderBy("createdAt", "desc"));(createdAt)
//linha 42 return snap.docs.map((d) => ({id: d.id, ...d.data()})); (data())
//Corrigir imports