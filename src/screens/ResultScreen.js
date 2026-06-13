import { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import { colors } from '../constants/colors';

export default function ResultScreen({ navigation, route }) {
  const { answers, topic, userName } = route.params;
  const [saved, setSaved] = useState(false);

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const percentage = Math.round((correctCount / total) * 100);

  useEffect(() => {
    saveScore();
  }, []);

  async function saveScore() {
    try {
      const stored = await AsyncStorage.getItem('@user');
      if (!stored) return;

      const user = JSON.parse(stored);

      await supabase.from('scores').insert({
        user_id: user.id,
        topic: topic.id,
        correct_count: correctCount,
        answers: answers.map((a) => ({
          questionId: a.questionId,
          chosen: a.chosen,
          correct: a.correct,
          isCorrect: a.isCorrect,
        })),
      });

      setSaved(true);
    } catch (error) {
      console.log('Erro ao salvar score:', error);
    }
  }

  function getFeedback() {
    if (percentage === 100) return { emoji: '🏆', message: 'Perfeito! Você gabaritou!' };
    if (percentage >= 80) return { emoji: '🎉', message: 'Muito bem! Quase lá!' };
    if (percentage >= 60) return { emoji: '👍', message: 'Bom trabalho! Continue praticando.' };
    if (percentage >= 40) return { emoji: '📚', message: 'Ainda há espaço para melhorar!' };
    return { emoji: '💪', message: 'Não desista! Tente novamente.' };
  }

  const feedback = getFeedback();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.emoji}>{feedback.emoji}</Text>
          <Text style={styles.title}>Resultado</Text>
          <Text style={styles.subtitle}>{feedback.message}</Text>
          {saved && (
            <Text style={styles.savedBadge}>✅ Score salvo!</Text>
          )}
        </View>

        {/* Placar */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreNumber}>{correctCount}/{total}</Text>
          <Text style={styles.scoreLabel}>{percentage}% de acertos</Text>
          <Text style={styles.scoreTopic}>{topic.label}</Text>
        </View>

        {/* Detalhes de cada pergunta */}
        <Text style={styles.sectionTitle}>Detalhes</Text>

        {answers.map((answer, index) => (
          <View
            key={index}
            style={[
              styles.answerCard,
              answer.isCorrect ? styles.answerCorrect : styles.answerWrong
            ]}
          >
            <View style={styles.answerHeader}>
              <Text style={styles.answerIndex}>Pergunta {index + 1}</Text>
              <Text style={styles.answerStatus}>
                {answer.isCorrect ? '✅ Acertou' : '❌ Errou'}
              </Text>
            </View>

            <Text style={styles.answerText}>{answer.text}</Text>

            {!answer.isCorrect && (
              <View style={styles.answerDetail}>
                <Text style={styles.answerChosen}>
                  Sua resposta: {answer.chosen}
                </Text>
                <Text style={styles.answerCorrectText}>
                  Resposta certa: {answer.correct}
                </Text>
              </View>
            )}
          </View>
        ))}

        {/* Botões */}
        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => navigation.navigate('Game', { topic, userName })}
        >
          <Text style={styles.buttonPrimaryText}>Tentar Novamente</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => navigation.navigate('Topics', { userName })}
        >
          <Text style={styles.buttonSecondaryText}>Escolher outro tópico</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 24,
    paddingBottom: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: colors.text,
    opacity: 0.6,
    textAlign: 'center',
  },
  savedBadge: {
    marginTop: 8,
    fontSize: 13,
    color: colors.success,
    fontWeight: '600',
  },
  scoreCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  scoreTopic: {
    fontSize: 13,
    color: '#FFFFFF',
    opacity: 0.7,
    marginTop: 8,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  answerCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  answerCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: colors.success,
  },
  answerWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: colors.error,
  },
  answerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  answerIndex: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    opacity: 0.6,
  },
  answerStatus: {
    fontSize: 13,
    fontWeight: '600',
  },
  answerText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  answerDetail: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#FCA5A5',
  },
  answerChosen: {
    fontSize: 13,
    color: colors.error,
    marginBottom: 2,
  },
  answerCorrectText: {
    fontSize: 13,
    color: colors.success,
    fontWeight: '600',
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonSecondary: {
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 12,
  },
  buttonSecondaryText: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.7,
  },
});