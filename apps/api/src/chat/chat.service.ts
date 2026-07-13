import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ollama } from 'ollama';

@Injectable()
export class ChatService {
  private readonly model: string;
  private readonly ollama: Ollama;

  constructor(config: ConfigService) {
    this.model = config.get('OLLAMA_MODEL', 'minimax-m3:cloud');
    this.ollama = new Ollama({
      host: config.get('OLLAMA_HOST', 'http://localhost:11434'),
    });
  }

  async chat(message: string) {
    try {
      const response = await this.ollama.chat({
        model: this.model,
        messages: [{ role: 'user', content: message }],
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
