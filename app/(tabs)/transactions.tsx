import React from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { useAppContext } from '@/context/AppContext';
import { useRouter } from 'expo-router';
import { Colors, SPACING } from '@/constants/colors';
import { FloatingActionButton } from '@/components/FloatingActionButton';

export default function TransactionsScreen() {
  const router = useRouter();
  const { transactions, isLoading } = useAppContext();
  const [refreshing, setRefreshing] = React.useState(false);

  // Función para manejar el refresh
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  // Manejar press en una transacción
  const handleTransactionPress = (transaction: any) => {
    router.push(`/transaction/${transaction.id}`);
  };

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

  // Renderizar item de la lista
  const renderTransaction = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.transactionItem}
      onPress={() => handleTransactionPress(item)}
    >
      <View style={styles.leftContent}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.date}>{formatDate(item.date)}</Text>
      </View>
      
      <View style={styles.rightContent}>
        <Text style={[
          styles.amount,
          { color: item.type === 'income' ? Colors.light.income : Colors.light.expense }
        ]}>
          {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Renderizar lista vacía
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No hay transacciones</Text>
      <Text style={styles.emptySubtitle}>
        Comienza agregando tu primera transacción
      </Text>
    </View>
  );

  // Key extractor para FlatList
  const keyExtractor = (item: any) => item.id;

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transacciones</Text>
      </View>

      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={keyExtractor}
        ListEmptyComponent={renderEmptyList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.light.primary}
          />
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      
      <FloatingActionButton 
        onPress={() => router.push('/add-transaction')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  listContainer: {
    flexGrow: 1,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  leftContent: {
    flex: 1,
    marginRight: SPACING.md,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: SPACING.xs,
  },
  description: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: SPACING.xs,
  },
  date: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
  rightContent: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xl * 2,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: SPACING.sm,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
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
});
