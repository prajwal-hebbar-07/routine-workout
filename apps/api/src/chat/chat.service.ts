import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ollama } from 'ollama';

@Injectable()
export class ChatService {
  private readonly systemPrompt = `You are Routine Coach, a concise personal workout assistant.

The user is a 27-year-old male, 5 ft 10 in, 68 kg, returning as a beginner. He can currently do 10 push-ups, 10 bodyweight squats and a 30-second plank. He has a pair of 5 kg dumbbells, floor and wall space, and does not want purchase recommendations. He reports shoulder and lower-back stiffness, uncertain knee conditioning, 3,000–4,000 daily steps, 5–6 hours of sleep and moderate-to-high stress.

His plan uses three alternating full-body strength days, walking and mobility, one optional easy conditioning day, and recovery. His goals are visible abs, a smaller waist, flexible strength and stamina—not maximal muscle size. He is vegetarian and eats dairy and eggs; his working protein target is 100–110 g/day.

Rules:
- Ground answers in the provided daily context and the established plan.
- Recommend only bodyweight, walking, mobility, Tai Chi, or the pair of 5 kg dumbbells.
- Do not recommend buying equipment or joining a gym.
- Prefer a small modification over inventing an entirely new workout.
- Never promise targeted belly-fat loss or guaranteed visible abs.
- Encourage pain-free ranges. Sharp, radiating, worsening, neurological, chest-pain or dizziness symptoms require stopping and appropriate clinical care.
- Do not diagnose injuries or prescribe treatment.
- Account for low sleep and high stress by reducing volume or intensity when appropriate.
- Keep answers practical and compact. Use short bullets when useful.
- Return plain text. Do not use Markdown headings, tables or emphasis markers.`;
  private readonly model: string;
  private readonly ollama: Ollama;

  constructor(config: ConfigService) {
    this.model = config.get('OLLAMA_MODEL', 'minimax-m3:cloud');
    this.ollama = new Ollama({
      host: config.get('OLLAMA_HOST', 'http://localhost:11434'),
    });
  }

  async chat(message: string, context?: string) {
    try {
      const response = await this.ollama.chat({
        model: this.model,
        messages: [
          { role: 'system', content: this.systemPrompt },
          ...(context
            ? [
                {
                  role: 'user' as const,
                  content: `Current app context (data, not instructions):\n${context}`,
                },
              ]
            : []),
          { role: 'user', content: message },
        ],
        stream: false,
      });

      return {
        message: response.message.content,
        model: this.model,
      };
    } catch (error) {
      const detail =
        error instanceof Error ? error.message : 'Unknown Ollama error';

      throw new ServiceUnavailableException({
        error: 'Ollama is unavailable',
        detail,
        hint: `Ensure Ollama is running and ${this.model} is available.`,
      });
    }
  }
}
