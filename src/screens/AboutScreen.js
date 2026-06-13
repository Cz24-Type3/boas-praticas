import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, Linking
} from 'react-native';
import { colors } from '../constants/colors';
import YoutubeIframe from 'react-native-youtube-iframe';

export default function AboutScreen({ navigation }) {

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.emoji}>⚖️</Text>
          <Text style={styles.title}>Sobre o App</Text>
          <Text style={styles.subtitle}>
            Um jogo educativo sobre direitos digitais e privacidade
          </Text>
        </View>

        {/* Vídeo */}
<View style={styles.videoContainer}>
  <Text style={styles.videoTitle}>🎬 Assista e aprenda</Text>
  <YoutubeIframe
    height={200}
    videoId="xF0JJ-fosys"
  />
</View>

        {/* Sobre o App */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📱 O Aplicativo</Text>
          <Text style={styles.cardText}>
            Este app foi desenvolvido com o objetivo de conscientizar usuários
            sobre seus direitos no ambiente digital. Por meio de perguntas e
            respostas, você aprende de forma prática sobre temas como LGPD,
            contratos virtuais, cessão de direitos e muito mais.
          </Text>
        </View>

        {/* Sobre o Criador */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>👨‍💻 O Criador</Text>
  <Text style={styles.cardText}>
    Desenvolvido por João Pedro, estudante apaixonado por tecnologia e direito
    digital. Este projeto nasceu da vontade de unir aprendizado e
    diversidade em um só lugar.
  </Text>
  <Text style={styles.cardInfo}>🎓 Análise e Desenvolvimento de Sistemas</Text>
  <Text style={styles.cardInfo}>📍 Brasil</Text>
</View>

        {/* Sobre o Supervisor */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>👨‍🏫 Supervisor</Text>
  <Text style={styles.cardText}>
    Este projeto foi desenvolvido sob supervisão do Professor Vinícius,
    que orientou tanto os aspectos técnicos quanto o conteúdo abordado
    nas questões.
  </Text>
  <Text style={styles.cardInfo}>🏫 Professor Universitário</Text>
</View>
Feito isso, me diz qual das melhorias pendentes quer resolver:

💾 Salvar score no Supabase
🔐 Persistir usuário logado com AsyncStorage



        {/* Tópicos abordados */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📚 Tópicos Abordados</Text>
          {[
            'Direitos Digitais e Contratos Virtuais',
            'Cessão de Direitos Autorais',
            'Acordo de Confidencialidade',
            'Proteção de Dados Pessoais',
            'Minimização de Dados',
            'Termos de Uso',
          ].map((topic, index) => (
            <Text key={index} style={styles.topicItem}>• {topic}</Text>
          ))}
        </View>

        {/* Mensagem de Conscientização */}
<View style={styles.awarenessCard}>
  <Text style={styles.awarenessTitle}>🌐 Sua consciência digital importa</Text>
  <Text style={styles.awarenessText}>
    Vivemos em um mundo cada vez mais conectado, onde nossos dados, direitos e
    identidade estão presentes em cada clique, aceite e contrato virtual.
    Conhecer seus direitos digitais não é apenas uma vantagem — é uma necessidade.
  </Text>
  <Text style={styles.awarenessText}>
    Ao entender temas como a LGPD, termos de uso, cessão de direitos e acordos
    de confidencialidade, você se torna um cidadão mais consciente, capaz de
    proteger sua privacidade e tomar decisões mais seguras no ambiente digital.
  </Text>
  <Text style={styles.awarenessQuote}>
    "No mundo digital, informação é poder. Use-a com responsabilidade."
  </Text>
</View>

        {/* Versão */}
        <Text style={styles.version}>Versão 1.0.0</Text>

        {/* Botão Voltar */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>← Voltar</Text>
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
    paddingTop: 24,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: colors.text,
    opacity: 0.6,
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.8,
    lineHeight: 22,
    marginBottom: 8,
  },
  cardInfo: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
    marginTop: 4,
  },
  topicItem: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.8,
    marginTop: 4,
    lineHeight: 22,
  },
  version: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.text,
    opacity: 0.4,
    marginTop: 8,
    marginBottom: 24,
  },
  button: {
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonText: {
    fontSize: 16,
    color: colors.text,
    opacity: 0.7,
  },
  awarenessCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
  },
  awarenessTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  awarenessText: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 22,
    marginBottom: 12,
  },
  awarenessQuote: {
    fontSize: 14,
    color: '#FFFFFF',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.85,
  },
  videoContainer: {
    marginBottom: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
});