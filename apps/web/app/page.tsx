'use client';

import { FormEvent, useState } from 'react';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

type ChatResponse = {
  message?: string;
  model?: string;
  error?: string;
  detail?: string;
};

export default function Home() {
  const [prompt, setPrompt] = useState(
    'Create a simple 20-minute full-body workout.',
  );
  const [answer, setAnswer] = useState('');
  const [model, setModel] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setAnswer('');
    setError('');

    try {
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt }),
      });
      const data = (await response.json()) as ChatResponse;

      if (!response.ok) {
        throw new Error(data.detail ?? data.error ?? 'The API request failed.');
      }

      setAnswer(data.message ?? 'The model returned an empty response.');
      setModel(data.model ?? '');
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not reach the API.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">Local-first foundation</p>
        <h1>Routine Workout</h1>
        <p className="intro">
          Next.js talks to NestJS, and NestJS sends your prompt through local
          Ollama to MiniMax Cloud.
        </p>
      </section>

      <section className="panel">
        <form onSubmit={submit}>
          <label htmlFor="prompt">Try the AI connection</label>
          <textarea
            id="prompt"
            onChange={(event) => setPrompt(event.target.value)}
            rows={5}
            value={prompt}
          />
          <button disabled={loading || !prompt.trim()} type="submit">
            {loading ? 'Asking MiniMax…' : 'Generate workout'}
          </button>
        </form>

        {(answer || error) && (
          <div
            className={error ? 'response error' : 'response'}
            aria-live="polite"
          >
            <div className="response-heading">
              <strong>{error ? 'Connection issue' : 'MiniMax response'}</strong>
              {model && <span>{model}</span>}
            </div>
            <p>{error || answer}</p>
          </div>
        )}
      </section>
    </main>
  );
}
