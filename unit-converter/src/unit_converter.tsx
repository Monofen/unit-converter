import  {useState} from 'react'

const unit_converter = () => {

  const [inputValue, setInputValue] = useState('');

  const [convertUnit, setConvertUnit] = useState('C');

  const handleButtonClick = (value: string) => {
    setInputValue(prevValue => prevValue + value);
  }

  const handleClear = () => {
    setInputValue('');
  }

  const handleBackspace = () => {
    setInputValue(prevValue => prevValue.slice(0, -1));
  }

  const handleConvert = (value: string, convertUnit: string) => {
    // conversion of celcius to ferenheit or vice versa. and also length conversion of mile to km
    try {
      setConvertUnit(convertUnit);
      value=value;
      switch (convertUnit) {
        case 'C':
          setInputValue((parseFloat(inputValue) * 9 / 5 + 32).toString());
          break;
        case 'F':
          setInputValue(((parseFloat(inputValue) - 32) * 5 / 9).toString());
          break;
        case 'Mi':
          setInputValue((parseFloat(inputValue) / 1.60934).toString());
          break;
        case 'Km':
          setInputValue((parseFloat(inputValue) * 1.60934).toString());
          break;
        default:
          setInputValue('Invalid input');
      }
    }catch (error) {
      setInputValue('Invalid input');
    }
  }
  return (
    <div>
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
      <div>
        <button onClick={() => handleButtonClick('1')}>1</button>
        <button onClick={() => handleButtonClick('2')}>2</button>
        <button onClick={() => handleButtonClick('3')}>3</button>
        <button onClick={() => handleButtonClick('4')}>4</button>
        <button onClick={() => handleButtonClick('5')}>5</button>
        <button onClick={() => handleButtonClick('6')}>6</button>
        <button onClick={() => handleButtonClick('7')}>7</button>
        <button onClick={() => handleButtonClick('8')}>8</button>
        <button onClick={() => handleButtonClick('9')}>9</button>
        <button onClick={() => handleButtonClick('0')}>0</button>
        <button onClick={handleClear}>C</button>
        <button onClick={handleBackspace}>⌫</button>
        <button onClick={() => handleConvert(inputValue, convertUnit)}>=</button>
      </div>
      <div><label>Converted value:</label> <textarea value={[inputValue, convertUnit].join('  ')} readOnly /> </div>
    </div>
  )
}

export default unit_converter