import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, SafeAreaView, Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../constants/colors';
import { topics } from '../constants/topics';

export default function TopicsScreen({ navigation, route }) {
  const { userName } = route.params;

  function handleTopicSelect(topic) {
    navigation.navigate('Game', { topic, userName });
  }

  function handleAbout() {
    navigation.navigate('About');
  }

  async function handleLogout() {
    Alert.alert(
      'Sair',
      'Deseja voltar para a tela inicial?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('@user');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Register' }],
            });
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {userName}! 👋</Text>
          <Text style={styles.subtitle}>Escolha um tópico para começar</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {topics.map((topic) => (
          <TouchableOpacity
            key={topic.id}
            style={styles.card}
            onPress={() => handleTopicSelect(topic)}
          >
            <Text style={styles.cardText}>{topic.label}</Text>
            <Text style={styles.cardArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.aboutButton} onPress={handleAbout}>
        <Text style={styles.aboutText}>Sobre o App</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 48,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.6,
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutText: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.6,
  },
  list: {
    paddingHorizontal: 32,
    gap: 12,
  },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  cardArrow: {
    fontSize: 18,
    color: colors.primary,
    marginLeft: 12,
  },
  aboutButton: {
    margin: 32,
    padding: 16,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  aboutText: {
    fontSize: 15,
    color: colors.text,
    opacity: 0.6,
  },
});