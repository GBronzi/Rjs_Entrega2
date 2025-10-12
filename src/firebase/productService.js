import { collection, getDocs, doc, getDoc, addDoc } from "firebase/firestore";
import { db } from "./config";

// Nombre de la colección en Firestore
const COLLECTION_NAME = "productos";

/**
 * Obtener todos los productos de Firestore
 */
export const getProducts = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const products = [];
    
    querySnapshot.forEach((doc) => {
      products.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return products;
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    throw error;
  }
};

/**
 * Obtener un producto por ID
 */
export const getProductById = async (id) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      console.log("No existe el producto!");
      return null;
    }
  } catch (error) {
    console.error("Error obteniendo producto:", error);
    throw error;
  }
};

/**
 * Agregar un producto a Firestore (útil para migración inicial)
 */
export const addProduct = async (product) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), product);
    console.log("Producto agregado con ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error agregando producto:", error);
    throw error;
  }
};

