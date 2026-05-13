import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {
  const [input, setInput] = useState('');

  const handlePress = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput('');
  };

  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  const calculatePercentage = () => {
    try {
      const result = (parseFloat(eval(input)) / 100).toString();
      setInput(result);
    } catch (error) {
      setInput('Error');
    }
  };

  const calculateResult = () => {
    try {
      // Basic sanitization for simple eval
      const result = eval(input).toString();
      setInput(result);
    } catch (error) {
      setInput('Error');
    }
  };

  const handleScientific = (func) => {
    try {
      let currentVal = eval(input);
      let result;
      switch (func) {
        case 'sin': result = Math.sin(currentVal); break;
        case 'cos': result = Math.cos(currentVal); break;
        case 'tan': result = Math.tan(currentVal); break;
        case '√': result = Math.sqrt(currentVal); break;
        default: return;
      }
      setInput(result.toFixed(4).toString());
    } catch (e) {
      setInput('Error');
    }
  };

  const buttons = [
    ['sin', 'cos', 'tan', '√'],
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '%', '+'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.display} numberOfLines={1} adjustsFontSizeToFit>
          {input || '0'}
        </Text>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={[styles.button, styles.utilButton]} onPress={clearInput}>
          <Text style={styles.buttonText}>AC</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.utilButton]} onPress={backspace}>
          <Text style={styles.buttonText}>⌫</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={calculateResult}>
          <Text style={styles.buttonText}>=</Text>
        </TouchableOpacity>
      </View>

      {buttons.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((btn) => (
            <TouchableOpacity
              key={btn}
              style={[
                styles.button,
                ['sin', 'cos', 'tan', '√'].includes(btn) ? styles.sciButton : null
              ]}
              onPress={() => {
                if (['sin', 'cos', 'tan', '√'].includes(btn)) {
                  handleScientific(btn);
                } else if (btn === '%') {
                  calculatePercentage();
                } else {
                  handlePress(btn);
                }
              }}
            >
              <Text style={styles.buttonText}>{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#000',
    padding: 10,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  display: {
    fontSize: 60,
    color: '#fff',
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    flex: 1,
    backgroundColor: '#333',
    paddingVertical: 20,
    margin: 5,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sciButton: {
    backgroundColor: '#222',
  },
  utilButton: {
    backgroundColor: '#a5a5a5',
  },
  actionButton: {
    backgroundColor: '#ff9500',
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
  },
});