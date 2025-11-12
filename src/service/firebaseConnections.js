// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getFirestore,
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
    serverTimestamp
} from "firebase/firestore";

// IMPORTANTE: Adicionar autenticação
import { getAuth, signInAnonymously } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmLwA456KPxVwtDSMVxodKrDvL-EE25_4",
  authDomain: "projeto-crud-avaliacao-final.firebaseapp.com",
  projectId: "projeto-crud-avaliacao-final",
  storageBucket: "projeto-crud-avaliacao-final.firebasestorage.app",
  messagingSenderId: "487072646529",
  appId: "1:487072646529:web:4d85234dcf0485dfb95480",
  measurementId: "G-B6QC06C5ZG"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app); // Inicializa autenticação

 //CORREÇÃO: CHAMADA DA FUNÇÃO DE AUTENTICAÇÃO AGORA ESTÁ PRESENTE
// ************************************************************
signInAnonymously(auth).then(() => {
    console.log("SUCESSO: Usuário logado anonimamente. O Firestore deve funcionar.");
}).catch((error) => {
    // Isso deve alertar se o Firebase Auth não estiver habilitado para seu projeto.
    console.error("ERRO CRÍTICO: Não foi possível logar anonimamente. Verifique se o Firebase Auth (Login Anônimo) está habilitado.", error);
});


const produtosCollection = collection(db, "produtos");

export{
    db,
    produtosCollection,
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
    serverTimestamp
};

