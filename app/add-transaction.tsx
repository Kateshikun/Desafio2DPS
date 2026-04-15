import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext, CATEGORIES } from '@/context/AppContext';
import { Colors, SPACING } from '@/constants/colors';

export default function AddTransactionScreen() {
  const router = useRouter();
  const { addTransaction } = useAppContext();
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    amount: '',
    type: 'expense' as 'income' | 'expense',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Obtener categorías según el tipo
  const availableCategories = CATEGORIES[formData.type];

  // Validar formulario
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validar monto
    const amount = parseFloat(formData.amount);
    if (!formData.amount.trim()) {
      newErrors.amount = 'El monto es requerido';
    } else if (amount <= 0) {
      newErrors.amount = 'El monto debe ser mayor a 0';
    }

    // Validar categoría
    if (!formData.category.trim()) {
      newErrors.category = 'La categoría es requerida';
    }

    // Validar descripción
    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida';
    } else if (formData.description.length < 3) {
      newErrors.description = 'La descripción debe tener al menos 3 caracteres';
    }

    // Validar fecha
    if (!formData.date.trim()) {
      newErrors.date = 'La fecha es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambio en los campos
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Limpiar error del campo cuando el usuario escribe
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Si cambia el tipo, limpiar categoría
    if (field === 'type') {
      setFormData(prev => ({ ...prev, category: '', type: value as 'income' | 'expense' }));
    }
  };

  // Manejar submit del formulario
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const amount = parseFloat(formData.amount);
      
      await addTransaction({
        amount,
        type: formData.type,
        category: formData.category,
        description: formData.description,
        date: formData.date,
      });

      Alert.alert(
        'Éxito',
        'Transacción agregada correctamente',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar la transacción');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Renderizar selector de tipo
  const renderTypeSelector = () => (
    <View style={styles.section}>
      <Text style={styles.label}>Tipo de transacción</Text>
      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            formData.type === 'income' && styles.typeButtonActiveIncome,
          ]}
          onPress={() => handleInputChange('type', 'income')}
        >
          <Text style={[
            styles.typeButtonText,
            formData.type === 'income' && styles.typeButtonTextActive,
          ]}>
            Ingreso
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            formData.type === 'expense' && styles.typeButtonActiveExpense,
          ]}
          onPress={() => handleInputChange('type', 'expense')}
        >
          <Text style={[
            styles.typeButtonText,
            formData.type === 'expense' && styles.typeButtonTextActive,
          ]}>
            Gasto
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Renderizar selector de categorías
  const renderCategorySelector = () => (
    <View style={styles.section}>
      <Text style={styles.label}>Categoría</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        <View style={styles.categoryContainer}>
          {availableCategories.map((category: string) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                formData.category === category && styles.categoryButtonActive,
              ]}
              onPress={() => handleInputChange('category', category)}
            >
              <Text style={[
                styles.categoryButtonText,
                formData.category === category && styles.categoryButtonTextActive,
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Agregar Transacción</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTypeSelector()}
        {renderCategorySelector()}

        <View style={styles.section}>
          <Text style={styles.label}>Monto ($)</Text>
          <TextInput
            style={[
              styles.input,
              errors.amount && styles.inputError,
            ]}
            placeholder="0.00"
            value={formData.amount}
            onChangeText={(value) => handleInputChange('amount', value)}
            keyboardType="numeric"
            autoFocus
          />
          {errors.amount && <Text style={styles.errorText}>{errors.amount}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[
              styles.input,
              errors.description && styles.inputError,
            ]}
            placeholder="Describe esta transacción"
            value={formData.description}
            onChangeText={(value) => handleInputChange('description', value)}
            multiline
            maxLength={100}
          />
          {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Fecha</Text>
          <TextInput
            style={[
              styles.input,
              errors.date && styles.inputError,
            ]}
            value={formData.date}
            onChangeText={(value) => handleInputChange('date', value)}
            placeholder="YYYY-MM-DD"
          />
          {errors.date && <Text style={styles.errorText}>{errors.date}</Text>}
        </View>

        <View style={styles.submitSection}>
          <TouchableOpacity
            style={[
              styles.submitButton,
              isSubmitting && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? 'Agregando...' : 'Agregar Transacción'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  cancelText: {
    fontSize: 16,
    color: Colors.light.primary,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: SPACING.sm,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  typeButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  typeButtonActiveIncome: {
    backgroundColor: Colors.light.income,
    borderColor: Colors.light.income,
  },
  typeButtonActiveExpense: {
    backgroundColor: Colors.light.expense,
    borderColor: Colors.light.expense,
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  typeButtonTextActive: {
    color: 'white',
  },
  categoryScroll: {
    marginBottom: SPACING.sm,
  },
  categoryContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  categoryButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.surface,
  },
  categoryButtonActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  categoryButtonText: {
    fontSize: 14,
    color: Colors.light.text,
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: SPACING.md,
    fontSize: 16,
    color: Colors.light.text,
    backgroundColor: Colors.light.surface,
  },
  inputError: {
    borderColor: Colors.light.expense,
  },
  errorText: {
    fontSize: 12,
    color: Colors.light.expense,
    marginTop: SPACING.xs,
  },
  submitSection: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  submitButton: {
    backgroundColor: Colors.light.primary,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
