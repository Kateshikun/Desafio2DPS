import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ScrollView 
} from 'react-native';
import { useAppContext } from '@/context/AppContext';
import { Colors, SPACING } from '@/constants/colors';

export default function ProfileScreen() {
  const { profile, updateProfile, getTotalBalance, getTotalIncome, getTotalExpenses } = useAppContext();
  
  // Estado del formulario
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formatear moneda simple
  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  // Validar formulario
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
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
  };

  // Guardar cambios
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await updateProfile({
        name: formData.name,
        currency: '$',
        monthlyBudget: 1000,
      });

      setIsEditing(false);
      Alert.alert('Éxito', 'Tu perfil ha sido actualizado');
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar tu perfil');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cancelar edición
  const handleCancel = () => {
    setFormData({
      name: profile.name,
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
        <TouchableOpacity 
          onPress={isEditing ? handleCancel : () => setIsEditing(true)}
        >
          <Text style={styles.editButtonText}>
            {isEditing ? 'Cancelar' : 'Editar'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Resumen financiero */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Resumen Financiero</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Balance Total:</Text>
            <Text style={styles.summaryValue}>
              {formatCurrency(getTotalBalance())}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ingresos:</Text>
            <Text style={[styles.summaryValue, { color: Colors.light.income }]}>
              +{formatCurrency(getTotalIncome())}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Gastos:</Text>
            <Text style={[styles.summaryValue, { color: Colors.light.expense }]}>
              -{formatCurrency(getTotalExpenses())}
            </Text>
          </View>
        </View>

        {/* Formulario de edición */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Información Personal</Text>
          
          <View style={styles.field}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              style={[
                styles.input,
                !isEditing && styles.inputDisabled,
                errors.name && styles.inputError,
              ]}
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
              placeholder="Tu nombre"
              editable={isEditing}
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>
        </View>

        {/* Botones de acción */}
        {isEditing && (
          <View style={styles.actionsSection}>
            <TouchableOpacity
              style={[
                styles.saveButton,
                isSubmitting && styles.saveButtonDisabled,
              ]}
              onPress={handleSave}
              disabled={isSubmitting}
            >
              <Text style={styles.saveButtonText}>
                {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Información adicional */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Acerca de la App</Text>
          <Text style={styles.infoText}>
            Gastos App v1.0.0
          </Text>
          <Text style={styles.infoText}>
            Tu aplicación personal para controlar finanzas
          </Text>
          <Text style={styles.infoText}>
            Tus datos se guardan localmente en este dispositivo
          </Text>
        </View>
      </ScrollView>
    </ScrollView>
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
  editButtonText: {
    fontSize: 16,
    color: Colors.light.primary,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: SPACING.lg,
  },
  summarySection: {
    backgroundColor: Colors.light.surface,
    padding: SPACING.lg,
    borderRadius: 12,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  summaryLabel: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  formSection: {
    marginBottom: SPACING.lg,
  },
  field: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: SPACING.sm,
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
  inputDisabled: {
    backgroundColor: Colors.light.background,
    borderColor: Colors.light.border,
  },
  inputError: {
    borderColor: Colors.light.expense,
  },
  errorText: {
    fontSize: 12,
    color: Colors.light.expense,
    marginTop: SPACING.xs,
  },
  actionsSection: {
    marginBottom: SPACING.lg,
  },
  saveButton: {
    backgroundColor: Colors.light.primary,
    paddingVertical: SPACING.md,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  infoSection: {
    padding: SPACING.lg,
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: SPACING.sm,
  },
  infoText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: SPACING.xs,
  },
});
