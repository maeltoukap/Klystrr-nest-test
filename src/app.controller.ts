import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('App')
@Controller()
export class AppController {
  @Get('welcome')
  @ApiOperation({ summary: 'Welcome message' })
  @ApiResponse({ status: 200, description: 'Returns a welcome message.' })
  welcome(): { message: string } {
    return { message: 'Welcome to the API!' };
  }

  @Get('test')
  @ApiOperation({ summary: 'Test route' })
  @ApiResponse({ status: 200, description: 'Returns a test message.' })
  test(): { message: string; status: string } {
    return { message: 'Test route is working!', status: 'ok' };
  }
}
