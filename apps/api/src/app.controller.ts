import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return {
      service: 'routine-workout-api',
      status: 'ok',
    };
  }
}
