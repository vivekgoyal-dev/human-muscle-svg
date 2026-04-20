import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Body from 'react-native-body-highlighter';

const BODY_PARTS = [
  { label: 'Arms/Shoulders', slugs: ['biceps', 'triceps', 'deltoids'] },
  { label: 'Forearms', slugs: ['forearm'] },
  { label: 'Glutes/Back', slugs: ['gluteal', 'lower-back'] },
  { label: 'Back', slugs: ['trapezius', 'upper-back', 'lower-back'] },
  { label: 'Chest', slugs: ['chest'] },
  { label: 'Upper Back', slugs: ['upper-back', 'trapezius'] },
  { label: 'Abs', slugs: ['abs', 'obliques'] },
  { label: 'Upper Legs', slugs: ['quadriceps', 'hamstring', 'adductors'] },
  { label: 'Lower Legs', slugs: ['calves', 'tibialis'] },
];

const HIGHLIGHT_COLOR = '#e53935';
const BODY_COLOR = '#d9d9d9';

export default function App() {
  const [selected, setSelected] = useState(BODY_PARTS[0].label);
  const [gender, setGender] = useState('male');

  const active = BODY_PARTS.find((p) => p.label === selected);
  const data = active
    ? active.slugs.map((slug) => ({ slug, intensity: 1 }))
    : [];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Human Muscle Anatomy</Text>
        <Text style={styles.subtitle}>
          Select a body part to highlight the target muscles.
        </Text>

        <View style={styles.genderRow}>
          {['male', 'female'].map((g) => (
            <TouchableOpacity
              key={g}
              style={[styles.genderBtn, gender === g && styles.genderBtnActive]}
              onPress={() => setGender(g)}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === g && styles.genderTextActive,
                ]}
              >
                {g === 'male' ? 'Male' : 'Female'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.modelsRow}>
          <View style={styles.modelWrap}>
            <Text style={styles.modelLabel}>FRONT</Text>
            <Body
              data={data}
              gender={gender}
              side="front"
              colors={[HIGHLIGHT_COLOR]}
              defaultFill={BODY_COLOR}
              scale={1.1}
            />
          </View>
          <View style={styles.modelWrap}>
            <Text style={styles.modelLabel}>BACK</Text>
            <Body
              data={data}
              gender={gender}
              side="back"
              colors={[HIGHLIGHT_COLOR]}
              defaultFill={BODY_COLOR}
              scale={1.1}
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>BODY PARTS</Text>
        <View style={styles.options}>
          {BODY_PARTS.map((part) => {
            const isActive = selected === part.label;
            return (
              <TouchableOpacity
                key={part.label}
                style={[styles.option, isActive && styles.optionActive]}
                onPress={() => setSelected(part.label)}
              >
                <Text
                  style={[
                    styles.optionText,
                    isActive && styles.optionTextActive,
                  ]}
                >
                  {part.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 20,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  genderBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4e4e7',
    backgroundColor: '#f4f4f5',
    alignItems: 'center',
  },
  genderBtnActive: {
    backgroundColor: '#1a1a1a',
    borderColor: '#1a1a1a',
  },
  genderText: {
    fontSize: 15,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  genderTextActive: {
    color: '#fff',
  },
  modelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    backgroundColor: '#fafafa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e4e4e7',
    paddingVertical: 16,
    marginBottom: 24,
  },
  modelWrap: {
    alignItems: 'center',
  },
  modelLabel: {
    fontSize: 11,
    color: '#666',
    letterSpacing: 1.2,
    marginBottom: 8,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 12,
    color: '#666',
    letterSpacing: 1.2,
    fontWeight: '600',
    marginBottom: 10,
  },
  options: {
    gap: 8,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e4e4e7',
    backgroundColor: '#f4f4f5',
  },
  optionActive: {
    backgroundColor: '#e53935',
    borderColor: '#e53935',
  },
  optionText: {
    fontSize: 15,
    color: '#1a1a1a',
  },
  optionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
});
