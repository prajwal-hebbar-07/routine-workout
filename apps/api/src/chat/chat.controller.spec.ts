import { Test } from '@nestjs/testing';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

describe('ChatController', () => {
  const chat = jest.fn();
  let controller: ChatController;

  beforeEach(async () => {
    chat.mockReset();
    const module = await Test.createTestingModule({
      controllers: [ChatController],
      providers: [{ provide: ChatService, useValue: { chat } }],
    }).compile();

    controller = module.get(ChatController);
  });

  it('passes the question and daily context to the coach', async () => {
    chat.mockResolvedValue({ message: 'Keep the session easy.' });

    await expect(
      controller.chat({
        message: 'Should I reduce today’s workout?',
        context: 'Sleep: 4.5 hours',
      }),
    ).resolves.toEqual({ message: 'Keep the session easy.' });

    expect(chat).toHaveBeenCalledWith(
      'Should I reduce today’s workout?',
      'Sleep: 4.5 hours',
    );
  });
});
