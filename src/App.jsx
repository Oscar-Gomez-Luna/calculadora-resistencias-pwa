import { useState } from 'react';
import './App.css';

function App() {
  const [band1, setBand1] = useState('cafe');
  const [band2, setBand2] = useState('cafe');
  const [band3, setBand3] = useState('negro');
  const [tolerance, setTolerance] = useState('dorado');
  const [result, setResult] = useState('');

  const colorData = {
    negro: { value: 0, multiplier: 1, color: '#000000', text: 'white' },
    cafe: { value: 1, multiplier: 10, color: '#8B4513', text: 'white' },
    rojo: { value: 2, multiplier: 100, color: '#FF0000', text: 'white' },
    naranja: { value: 3, multiplier: 1000, color: '#FF8C00', text: 'black' },
    amarillo: { value: 4, multiplier: 10000, color: '#FFFF00', text: 'black' },
    verde: { value: 5, multiplier: 100000, color: '#008000', text: 'white' },
    azul: { value: 6, multiplier: 1000000, color: '#0000FF', text: 'white' },
    violeta: { value: 7, multiplier: 10000000, color: '#8B00FF', text: 'white' },
    gris: { value: 8, multiplier: 100000000, color: '#808080', text: 'white' },
    blanco: { value: 9, multiplier: 1000000000, color: '#FFFFFF', text: 'black' }
  };

  const toleranceData = {
    dorado: { value: 5, color: '#FFD700', text: 'black' },
    plata: { value: 10, color: '#C0C0C0', text: 'black' },
    rojo: { value: 2, color: '#FF0000', text: 'white' }
  };

  const calculateResistance = () => {
    const digit1 = colorData[band1].value;
    const digit2 = colorData[band2].value;
    const multiplier = colorData[band3].multiplier;
    const toleranceValue = toleranceData[tolerance].value;
    
    const resistance = (digit1 * 10 + digit2) * multiplier;
    
    let formattedValue;
    if (resistance >= 1000) {
      formattedValue = `${resistance / 1000} kΩ`;
    } else {
      formattedValue = `${resistance} Ω`;
    }
    
    setResult(`${formattedValue} ± ${toleranceValue}%`);
  };

  return (
    <div className="app-container">
      <div className="calculator-card">
        <h1 className="main-title">Calculadora de Resistencias</h1>

        <div className="resistor-container">
          <div className="resistor-visual">
            <div className="wire wire-left"></div>
            
            <div className="resistor-body">
              <div className="resistor-bands">
                <div 
                  className="band band-1"
                  style={{ backgroundColor: colorData[band1].color }}
                ></div>
                <div 
                  className="band band-2"
                  style={{ backgroundColor: colorData[band2].color }}
                ></div>
                <div 
                  className="band band-3"
                  style={{ backgroundColor: colorData[band3].color }}
                ></div>
                <div 
                  className="band band-4"
                  style={{ backgroundColor: toleranceData[tolerance].color }}
                ></div>
              </div>
            </div>
            
            <div className="wire wire-right"></div>
          </div>
        </div>

        <div className="selectors-grid">
          <div className="selector-group">
            <label className="selector-label">1ra Banda</label>
            <select
              value={band1}
              onChange={(e) => setBand1(e.target.value)}
              className="selector"
            >
              {Object.keys(colorData).map((color) => (
                <option key={color} value={color} style={{
                        backgroundColor: colorData[color].color,
                        color: colorData[color].text
                      }}>
                  {color.charAt(0).toUpperCase() + color.slice(1)} ({colorData[color].value})
                </option>
              ))}
            </select>
          </div>

          <div className="selector-group">
            <label className="selector-label">2da Banda</label>
            <select
              value={band2}
              onChange={(e) => setBand2(e.target.value)}
              className="selector"
            >
              {Object.keys(colorData).map((color) => (
                <option key={color} value={color}style={{
                        backgroundColor: colorData[color].color,
                        color: colorData[color].text
                      }}>
                  {color.charAt(0).toUpperCase() + color.slice(1)} ({colorData[color].value})
                </option>
              ))}
            </select>
          </div>

          <div className="selector-group">
            <label className="selector-label">Multiplicadora</label>
            <select
              value={band3}
              onChange={(e) => setBand3(e.target.value)}
              className="selector"
            >
              {Object.keys(colorData).map((color) => (
                <option key={color} value={color} style={{
                        backgroundColor: colorData[color].color,
                        color: colorData[color].text
                      }}>
                  {color.charAt(0).toUpperCase() + color.slice(1)} (x{colorData[color].multiplier})
                </option>
              ))}
            </select>
          </div>

          <div className="selector-group">
            <label className="selector-label">Tolerancia</label>
            <select
              value={tolerance}
              onChange={(e) => setTolerance(e.target.value)}
              className="selector"
            >
              {Object.keys(toleranceData).map((color) => (
                <option key={color} value={color} style={{
                        backgroundColor: toleranceData[color].color,
                        color: toleranceData[color].text
                      }}>
                  {color.charAt(0).toUpperCase() + color.slice(1)} (±{toleranceData[color].value}%)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="button-container">
          <button onClick={calculateResistance} className="calculate-button">
            Calcular Resistencia
          </button>
        </div>

        {result && (
          <div className="result-container">
            <p className="result-label">Valor de la Resistencia:</p>
            <p className="result-value">{result}</p>
          </div>
        )}

        <div className="table-section">
          <h2 className="table-title">Tabla de Referencia</h2>
          <div className="table-wrapper">
            <table className="reference-table">
              <thead>
                <tr>
                  <th>Color</th>
                  <th>1ra Banda</th>
                  <th>2da Banda</th>
                  <th>Multiplicadora</th>
                  <th>Tolerancia</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ backgroundColor: '#000000', color: 'white' }}>
                  <td><strong>Negro</strong></td>
                  <td>0</td>
                  <td>0</td>
                  <td>x1</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#8B4513', color: 'white' }}>
                  <td><strong>Café</strong></td>
                  <td>1</td>
                  <td>1</td>
                  <td>x10</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#FF0000', color: 'white' }}>
                  <td><strong>Rojo</strong></td>
                  <td>2</td>
                  <td>2</td>
                  <td>x100</td>
                  <td>2%</td>
                </tr>
                <tr style={{ backgroundColor: '#FF8C00' }}>
                  <td><strong>Naranja</strong></td>
                  <td>3</td>
                  <td>3</td>
                  <td>x1000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#FFFF00' }}>
                  <td><strong>Amarillo</strong></td>
                  <td>4</td>
                  <td>4</td>
                  <td>x10000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#008000', color: 'white' }}>
                  <td><strong>Verde</strong></td>
                  <td>5</td>
                  <td>5</td>
                  <td>x100000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#0000FF', color: 'white' }}>
                  <td><strong>Azul</strong></td>
                  <td>6</td>
                  <td>6</td>
                  <td>x1000000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#8B00FF', color: 'white' }}>
                  <td><strong>Violeta</strong></td>
                  <td>7</td>
                  <td>7</td>
                  <td>x10000000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#808080', color: 'white' }}>
                  <td><strong>Gris</strong></td>
                  <td>8</td>
                  <td>8</td>
                  <td>x100000000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#FFFFFF' }}>
                  <td><strong>Blanco</strong></td>
                  <td>9</td>
                  <td>9</td>
                  <td>x1000000000</td>
                  <td>-</td>
                </tr>
                <tr style={{ backgroundColor: '#FFD700' }}>
                  <td><strong>Dorado</strong></td>
                  <td>-</td>
                  <td>-</td>
                  <td>-</td>
                  <td>5%</td>
                </tr>
                <tr style={{ backgroundColor: '#C0C0C0' }}>
                  <td><strong>Plata</strong></td>
                  <td>-</td>
                  <td>-</td>
                  <td>-</td>
                  <td>10%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;