import React, { useEffect, useState } from 'react';
import quoteData from '../data/Quote.json';

const Quote = () => {
  const categories = Object.keys(quoteData);

  const [category, setCategory] = useState(categories[0]); 
  const [quote, setQuote] = useState(null);
  const [usedQuote, setUsedQuote] = useState({});

  const getRandomQuotes = (cat = category) => {
    const quotes = quoteData[cat];
    if (!quotes || quotes.length === 0) return;

   
    if (usedQuote[cat]?.length === quotes.length) {
      setUsedQuote(prev => ({ ...prev, [cat]: [] }));
    }

    let index;
    do {
      index = Math.floor(Math.random() * quotes.length);
    } while (usedQuote[cat]?.includes(index));

    setUsedQuote(prev => ({
      ...prev,
      [cat]: [...(prev[cat] || []), index]
    }));

    setQuote(quotes[index]);
  };

 
  useEffect(() => {
    getRandomQuotes(category);
  }, []);

  
  useEffect(() => {
    getRandomQuotes(category);
  }, [category]);

  return (
    <div className='w-full flex justify-center py-10 px-4 items-center'>
      <div className='w-full max-w-xl bg-rose-50 shadow-lg rounded-2xl p-6'>
        <h2 className='text-2xl font-bold text-gray-800 text-center mb-6'>
          Random Quote Generator
        </h2>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className='w-full mb-6 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-200 '
        >
          {categories.map(cat => (
            <option key={cat} value={cat} >
              {cat.toUpperCase()}
            </option>
          ))}
        </select>

        {quote && (
          <div className='bg-rose-200 border border-gray-300 rounded-xl p-5 shadow-inner'>
            <p className='text-lg font-semibold text-gray-800 italic mb-3'>
              "{quote.text}"
            </p>
            <p className='text-right text-sm text-gray-600'>{quote.author}</p>
          </div>
        )}

        <button
          onClick={() => getRandomQuotes()}
          className='w-full mt-6 cursor-pointer hover:bg-rose-600 text-white font-semibold py-3 rounded-lg transition-all bg-rose-800'
        >
          Generate New Quote
        </button>
      </div>
    </div>
  );
};

export default Quote;
