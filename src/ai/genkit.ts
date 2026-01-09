import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI({
    apiKey: 'AIzaSyCmRZ4-ELDsC-6FEVUoLPLn0meXNjUqgO0',
  })],
  model: 'googleai/gemini-2.5-flash',
});
