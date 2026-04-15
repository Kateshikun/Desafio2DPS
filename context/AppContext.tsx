import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Hook de react que permite crear un "contenedor" para guardar TODAS las funciones y que cualquier
//pantalla hija pueda acceder a estas funciones
// Es mejor que pasarle a cada pantalla hija todas las funciones
const AppContext = createContext<any>(undefined); 

//Funcion para que cualquier pantalla pueda ocupar este contenedor
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe estar dentro del provider');
  }
  return context;
}

// Categorías simples
const CATEGORIES = {
  income: ['Salario', 'Ventas', 'Inversiones', 'Regalos', 'Otros ingresos'],
  expense: ['Comida', 'Transporte', 'Vivienda', 'Entretenimiento', 'Salud', 'Otros gastos']
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>({
    name: 'Usuario',
    currency: '$',
    monthlyBudget: 100,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Cargar datos desde AsyncStorage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedTransactions = await AsyncStorage.getItem('transactions');
      const storedProfile = await AsyncStorage.getItem('profile');

      if (storedTransactions) {
        setTransactions(JSON.parse(storedTransactions));
      }

      if (storedProfile) {
        setProfile(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Guardar transacciones
  const saveTransactions = async (newTransactions: any[]) => {
    try {
      await AsyncStorage.setItem('transactions', JSON.stringify(newTransactions));
    } catch (error) {
      console.error('Error saving transactions:', error);
    }
  };

  // Guardar perfil
  const saveProfile = async (newProfile: any) => {
    try {
      await AsyncStorage.setItem('profile', JSON.stringify(newProfile));
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  // Agregar transacción
  const addTransaction = async (transaction: any) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    const newTransactions = [...transactions, newTransaction];
    setTransactions(newTransactions);
    await saveTransactions(newTransactions);
  };

  // Eliminar transacción
  const deleteTransaction = async (id: string) => {
    const newTransactions = transactions.filter(t => t.id !== id);
    setTransactions(newTransactions);
    await saveTransactions(newTransactions);
  };

  // Actualizar perfil
  const updateProfile = async (newProfile: any) => {
    const updatedProfile = { ...profile, ...newProfile };
    setProfile(updatedProfile);
    await saveProfile(updatedProfile);
  };

  // Calcular totales
  const getTotalBalance = () => {
    return transactions.reduce((total, transaction) => {
      return total + (transaction.type === 'income' ? transaction.amount : -transaction.amount);
    }, 0);
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((total, t) => total + t.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((total, t) => total + t.amount, 0);
  };

  //Todas las referencias a las funciones que le pasare a las pantallas hijas
  const value = {
    transactions,
    profile,
    isLoading,
    addTransaction,
    deleteTransaction,
    updateProfile,
    getTotalBalance,
    getTotalIncome,
    getTotalExpenses,
  };


// Paso a cada hijo todas las funciones
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Exportar categorías para uso en componentes
export { CATEGORIES };
