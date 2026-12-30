import React, {useState} from 'react'

const unit_converter = () => {

  const [inputValue, setInputValue] = useState('');

  const handleButtonClick = (value: string) => {
    setInputValue(prevValue => prevValue + value);
  }

  const handleClear = () => {
    setInputValue('');
  }

  const handleBackspace = () => {
    setInputValue(prevValue => prevValue.slice(0, -1));
  }

  const handleConvert = () => {
    // conversion of celcius to ferenheit or vice versa. and also length conversion of mile to km
    try {
      

    }catch (error) {
      setInputValue('Invalid input');
    }
  }
  return (
    <div>
      
    </div>
  )
}

export default unit_converter