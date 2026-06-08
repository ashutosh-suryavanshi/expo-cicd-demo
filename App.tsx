import React, { useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Constants from 'expo-constants';

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const APP_ENV =
  (Constants.expoConfig?.extra?.appEnv as string | undefined) ?? 'development';

export default function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: Date.now().toString(), text: trimmed, done: false },
      ...prev,
    ]);
    setText('');
  };

  const toggleTodo = (id: string) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  const deleteTodo = (id: string) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Todo</Text>
        <View style={[styles.badge, badgeColor(APP_ENV)]}>
          <Text style={styles.badgeText}>{APP_ENV.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="What needs doing?"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTodo}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No todos yet. Add one above.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.todoRow}>
            <TouchableOpacity
              style={styles.todoTextWrap}
              onPress={() => toggleTodo(item.id)}
            >
              <Text style={[styles.todo, item.done && styles.todoDone]}>
                {item.done ? '✓ ' : '○ '}
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <Text style={styles.delete}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const badgeColor = (env: string) => {
  if (env === 'production') return { backgroundColor: '#dcfce7' };
  if (env === 'staging') return { backgroundColor: '#fef3c7' };
  return { backgroundColor: '#e0e7ff' };
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  title: { fontSize: 32, fontWeight: '700' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#1f2937' },
  inputRow: { flexDirection: 'row', marginVertical: 12, gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#3b3bdc',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addButtonText: { color: '#fff', fontWeight: '600' },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoTextWrap: { flex: 1 },
  todo: { fontSize: 16 },
  todoDone: { textDecorationLine: 'line-through', color: '#999' },
  delete: { fontSize: 18, color: '#c33', paddingHorizontal: 8 },
  empty: { textAlign: 'center', color: '#999', marginTop: 32 },
});
