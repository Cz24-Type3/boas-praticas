import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { supabase } from '../lib/supabase';
import { colors } from '../constants/colors';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleEnter() {
    if (!email.trim()) {
      Alert.alert('Atenção', 'Preencha seu e-mail para continuar.');
      return;
    }
  
    setLoading(true);
  
    const cleanEmail = email.trim().toLowerCase();
  
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', cleanEmail)
      .single();
  
    if (fetchError && fetchError.code !== 'PGRST116') {
      setLoading(false);
      Alert.alert('Erro', 'Não foi possível verificar o e-mail. Tente novamente.');
      return;
    }
  
    if (existingUser) {
      // Salva no AsyncStorage e entra
      await AsyncStorage.setItem('@user', JSON.stringify(existingUser));
      setLoading(false);
      navigation.navigate('Topics', { userName: existingUser.name });
      return;
    }
  
    if (!name.trim()) {
      setLoading(false);
      Alert.alert('Bem-vindo!', 'Parece que é seu primeiro acesso. Preencha seu nome para continuar.');
      return;
    }
  
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert({ name: name.trim(), email: cleanEmail })
      .select()
      .single();
  
    setLoading(false);
  
    if (insertError || !newUser) {
      Alert.alert('Erro', 'Não foi possível cadastrar. Tente novamente.');
      return;
    }
  
    // Salva no AsyncStorage e entra
    await AsyncStorage.setItem('@user', JSON.stringify(newUser));
    navigation.navigate('Topics', { userName: newUser.name });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>

        <Text style={styles.title}>Bem-vindo! 👋</Text>
        <Text style={styles.subtitle}>
          Teste seus conhecimentos sobre direitos digitais
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Seu e-mail"
          placeholderTextColor={colors.border}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Seu nome (apenas no primeiro acesso)"
          placeholderTextColor={colors.border}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleEnter}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Verificando...' : 'Entrar'}
          </Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.6,
    marginBottom: 40,
  },
  input: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.text,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});