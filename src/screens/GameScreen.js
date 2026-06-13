import { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, SafeAreaView, ActivityIndicator, Alert
} from 'react-native';
import { supabase } from '../lib/supabase';
import { colors } from '../constants/colors';

export default function GameScreen({ navigation, route }) {
  const { topic, userName } = route.params;

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('topic', topic.id)
      .limit(5);
  
    if (error || !data.length) {
      Alert.alert('Erro', 'Não foi possível carregar as perguntas.');
      navigation.goBack();
      return;
    }
  
    // Embaralha as opções de cada pergunta
    const shuffled = data.map((question) => ({
      ...question,
      options: [...question.options].sort(() => Math.random() - 0.5),
    }));
  
    setQuestions(shuffled);
    setLoading(false);
  }

  function handleSelect(option) {
    if (selected) return;
    setSelected(option);
  }

  function handleNext() {
    const question = questions[current];
    const isCorrect = selected === question.correct_answer;

    const updatedAnswers = [
      ...answers,
      {
        questionId: question.id,
        text: question.text,
        chosen: selected,
        correct: question.correct_answer,
        isCorrect,
      },
    ];

    if (current + 1 < questions.length) {
      setAnswers(updatedAnswers);
      setCurrent(current + 1);
      setSelected(null);
    } else {
      navigation.navigate('Result', {
        answers: updatedAnswers,
        topic,
        userName,
      });
    }
  }

  function getOptionStyle(option) {
    if (!selected) return styles.option;
    const question = questions[current];
    if (option === question.correct_answer) return [styles.option, styles.optionCorrect];
    if (option === selected) return [styles.option, styles.optionWrong];
    return styles.option;
  }

  function getOptionTextStyle(option) {
    if (!selected) return styles.optionText;
    const question = questions[current];
    if (option === question.correct_answer) return [styles.optionText, styles.optionTextHighlight];
    if (option === selected) return [styles.optionText, styles.optionTextHighlight];
    return styles.optionText;
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const question = questions[current];

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.topic}>{topic.label}</Text>
        <Text style={styles.progress}>{current + 1} / {questions.length}</Text>
      </View>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${((current + 1) / questions.length) * 100}%` }
          ]}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.questionText}>{question.text}</Text>

        <View style={styles.options}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(option)}
              onPress={() => handleSelect(option)}
              disabled={!!selected}
            >
              <Text style={getOptionTextStyle(option)}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {selected && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {current + 1 < questions.length ? 'Próxima →' : 'Ver Resultado →'}
          </Text>
        </TouchableOpacity>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
  },
  topic: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
    flex: 1,
  },
  progress: {
    fontSize: 13,
    color: colors.text,
    opacity: 0.5,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.secondary,
    marginHorizontal: 24,
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  questionText: {
    fontSize: 18,
    color: colors.text,
    lineHeight: 28,
    marginBottom: 32,
    fontWeight: '500',
  },
  options: {
    gap: 12,
  },
  option: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: colors.success,
  },
  optionWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: colors.error,
  },
  optionText: {
    fontSize: 15,
    color: colors.text,
  },
  optionTextHighlight: {
    fontWeight: '600',
  },
  nextButton: {
    margin: 24,
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});