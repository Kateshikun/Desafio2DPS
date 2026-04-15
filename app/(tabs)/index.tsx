import { FloatingActionButton } from '@/components/FloatingActionButton';
import { BORDER_RADIUS, Colors, SPACING } from '@/constants/colors';
import { useAppContext } from '@/context/AppContext';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const router = useRouter();
  const { 
    profile, 
    getTotalBalance, 
    getTotalIncome, 
    getTotalExpenses, 
    transactions,
    isLoading 
  } = useAppContext();

  // Mostrar pantalla de carga mientras se cargan los datos
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  // Obtener las últimas 5 transacciones
  const recentTransactions = transactions.slice(0, 5);

  // Formatear moneda simple
  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  // Formatear fecha simple
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hola, {profile.name}</Text>
        <Text style={styles.subtitle}>Tu balance total</Text>
      </View>

      {/* Tarjeta de balance principal */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceAmount}>
          {formatCurrency(getTotalBalance())}
        </Text>
        <View style={styles.balanceRow}>
          <View style={styles.balanceItem}>
            <Text style={[styles.balanceLabel, { color: Colors.light.income }]}>
              Ingresos
            </Text>
            <Text style={[styles.balanceValue, { color: Colors.light.income }]}>
              +{formatCurrency(getTotalIncome())}
            </Text>
          </View>
          <View style={styles.balanceItem}>
            <Text style={[styles.balanceLabel, { color: Colors.light.expense }]}>
              Gastos
            </Text>
            <Text style={[styles.balanceValue, { color: Colors.light.expense }]}>
              -{formatCurrency(getTotalExpenses())}
            </Text>
          </View>
        </View>
      </View>

      {/* Transacciones recientes */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transacciones Recientes</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/transactions')}>
            <Text style={styles.seeAllText}>Ver todas</Text>
          </TouchableOpacity>
        </View>
        {recentTransactions.map(transaction => (
          <TouchableOpacity 
            key={transaction.id} 
            style={styles.transactionItem}
            onPress={() => router.push(`/transaction/${transaction.id}`)}
          >
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionCategory}>
                {transaction.category}
              </Text>
              <Text style={styles.transactionDescription}>
                {transaction.description}
              </Text>
            </View>
            <Text style={[
              styles.transactionAmount,
              { color: transaction.type === 'income' ? Colors.light.income : Colors.light.expense }
            ]}>
              {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Espacio adicional para mover el botón más abajo */}
      <View style={styles.bottomSpacing} />
      
      <FloatingActionButton 
        onPress={() => router.push('/add-transaction')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  balanceCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
    backgroundColor: Colors.light.surface,
    borderRadius: BORDER_RADIUS.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.text,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  balanceItem: {
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    marginBottom: SPACING.xs,
  },
  balanceValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.light.primary,
    fontWeight: '500',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: SPACING.xs,
  },
  transactionDescription: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  bottomSpacing: {
    height: 80, // Espacio adicional para mover el botón más abajo
  },
});
