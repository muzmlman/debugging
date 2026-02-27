import logo from './logo.svg';
import './App.css';
import ExpensiveComponent from './task1';
import Parent from './task2';
import Counter from './task3';
import DataFetcher from './task4';
import { List } from './task5';

function App() {
  const items = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" }
  ];

  return (
    <div>
      <h2>Fruit List</h2>
      <List items={items} />
    </div>
  );
}

export default App;
