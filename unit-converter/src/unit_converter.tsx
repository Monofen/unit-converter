import  {useState} from 'react'
import './unit_converter.css'

const unit_converter = () => {

  const [inputValue, setInputValue] = useState('');

  const [convertUnit, setConvertUnit] = useState('C');
  const [convertedValue, setConvertedValue] = useState('');

  const handleButtonClick = (value: string) => {
    setInputValue(prevValue => prevValue + value);
  }

  const handleClear = () => {
    setInputValue('');
    setConvertedValue('');
  }

  const handleBackspace = () => {
    setInputValue(prevValue => prevValue.slice(0, -1));
  }

  const handleConvert = (value: string, convertUnit: string) => {
    const number = parseFloat(value);

    if (value.trim() === '' || Number.isNaN(number)) {
      setConvertedValue('Invalid input');
      return;
    }

    switch (convertUnit) {
      case 'C':
        setConvertedValue((number * 9 / 5 + 32).toString());
        break;
      case 'F':
        setConvertedValue(((number - 32) * 5 / 9).toString());
        break;
      case 'Mi':
        setConvertedValue((number / 1.60934).toString());
        break;
      case 'Km':
        setConvertedValue((number * 1.60934).toString());
        break;
      default:
        setConvertedValue('Invalid input');
    }
  }
  return (
    <div className='container'>
      <div className='calculator'>
        <div className='display'>
      <label>Convert from:</label>
      <textarea value={inputValue} readOnly />
      {convertUnit === 'C' ? (
        <label>Fahrenheit</label>
      ) : convertUnit === 'F' ? (
        <label>Celsius</label>
      ) : convertUnit === 'Mi' ? (
        <label>Kilometers</label>
      ) : (
        <label>Miles</label>
      )}
      <label>Convert to:</label>
      <select value={convertUnit} onChange={(e) => setConvertUnit(e.target.value)}>
        <option value="C">Celsius</option>
        <option value="F">Fahrenheit</option>
        <option value="Mi">Miles</option>
        <option value="Km">Kilometers</option>
      </select>
      </div>
      <div className='buttons'>
        <button onClick={() => handleButtonClick('1')}>1</button>
        <button onClick={() => handleButtonClick('2')}>2</button>
        <button onClick={() => handleButtonClick('3')}>3</button>
      </div>
      <div className='buttons'>  
        <button onClick={() => handleButtonClick('4')}>4</button>
        <button onClick={() => handleButtonClick('5')}>5</button>
        <button onClick={() => handleButtonClick('6')}>6</button>
      </div>
      <div className='buttons'>
        <button onClick={() => handleButtonClick('7')}>7</button>
        <button onClick={() => handleButtonClick('8')}>8</button>
        <button onClick={() => handleButtonClick('9')}>9</button>
      </div>
      <div className='buttons'>
        <button onClick={() => handleButtonClick('.')}>.</button>
        <button onClick={() => handleButtonClick('0')}>0</button>
        <button onClick={handleBackspace}>⌫</button>
      </div>
      <div className='buttons'>
        
        <button className='btn-clear' onClick={handleClear}>C</button>
        
        <button className='btn-equals' onClick={() => handleConvert(inputValue, convertUnit)}>=</button>
      </div >
      <div className='display'>
        <label>Converted value:</label>
        <textarea value={[convertedValue, convertUnit].join('  ')} readOnly />
      </div>
      </div>
    </div>
  )
}

export default unit_converter