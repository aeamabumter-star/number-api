import axios from 'axios';

const API = 'http://numbersapi.com';

export async function getNumberFact(type, number) {
  try {
    const formattedNumber = type === 'date' ? encodeURIComponent(number) : number;
    const res = await axios.get(`${API}/${formattedNumber}/${type}?json`);
    return res.data;
  } catch (error) {
    throw new Error('Failed to fetch number fact');
  }
}
