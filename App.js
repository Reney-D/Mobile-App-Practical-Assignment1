import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function App() {
  const categories = [
    {
      id: '1',
      title: 'Exercise',
      tasks: '12 Tasks',
      image: require('./assets/exercise.png'),
    },
    {
      id: '2',
      title: 'Study',
      tasks: '12 Tasks',
      image: require('./assets/study.png'),
    },
    {
      id: '3',
      title: 'Code & Dev',
      tasks: '15 Tasks',
      image: require('./assets/code.png'),
    },
    {
      id: '4',
      title: 'Cook & Dine',
      tasks: '6 Tasks',
      image: require('./assets/cook.png'),
    },
    {
      id: '5',
      title: 'Design',
      tasks: '10 Tasks',
      image: require('./assets/design.png'),
    },
    {
      id: '6',
      title: 'Finance',
      tasks: '5 Tasks',
      image: require('./assets/finance.png'),
    },
    {
      id: '7',
      title: 'Shopping',
      tasks: '9 Tasks',
      image: require('./assets/shopping.png'),
    },
  ];

  const ongoingTasks = [
    { id: '1', title: 'Mobile App Development' },
    { id: '2', title: 'Web Development' },
    { id: '3', title: 'Push Ups' },
    { id: '4', title: 'Data Structures & Algorithms' },
    { id: '5', title: 'UI/UX Design Wireframing' },
    { id: '6', title: 'Database System Optimization' },
    { id: '7', title: 'Machine Learning Model Training' },
    { id: '8', title: 'Code Review & Refactoring' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <View>
            <Text style={styles.headerTitle}>Hello , Devs</Text>
            <Text style={styles.headerSubtitle}>14 tasks today</Text>
          </View>
          <TouchableOpacity style={styles.avatarImageContainer} activeOpacity={0.8}>
            <Image
              source={require('./assets/avatar.png')}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.searchFilterContainer}>
          <View style={styles.searchBar}>
            <Feather name="search" size={20} color="#000000" style={styles.searchIcon} />
            <TextInput
              placeholder="Search"
              placeholderTextColor="#000000"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <Ionicons name="options-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryCard}>
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryTasks}>{category.tasks}</Text>
                </View>
                <Image
                  source={category.image}
                  style={styles.categoryImage}
                  resizeMode="contain"
                />
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <View style={styles.tasksListContainer}>
            {ongoingTasks.map((task) => (
              <View key={task.id} style={styles.taskCard}>
                <Text style={styles.taskTitle}>{task.title}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F0E8',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 40,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
  },
  avatarImageContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  searchFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    gap: 14,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#F0EBE5',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    paddingVertical: 0,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F05238',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#F05238',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  sectionContainer: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  categoriesScrollContent: {
    paddingRight: 20,
    gap: 16,
  },
  categoryCard: {
    width: 186,
    height: 196,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F2ECE5',
  },
  categoryHeader: {
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 2,
  },
  categoryTasks: {
    fontSize: 13,
    color: '#000000',
    fontWeight: '400',
  },
  categoryImage: {
    width: 130,
    height: 120,
    alignSelf: 'center',
  },
  tasksListContainer: {
    gap: 16,
  },
  taskCard: {
    backgroundColor: '#FAF5EF',
    borderRadius: 18,
    height: 128,
    paddingHorizontal: 24,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E8D1BA',
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: 24,
  },
});