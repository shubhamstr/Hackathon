import arcjet, { detectBot, shield } from '@arcjet/node';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { ArcjetNodeRequest } from '@arcjet/node';

@Injectable()
export class ArcjetService {
  private readonly client;

  constructor(configService: ConfigService) {
    this.client = arcjet({
      key: configService.getOrThrow<string>('ARCJET_KEY'),
      rules: [
        shield({ mode: 'LIVE' }),
        detectBot({
          mode: 'DRY_RUN',
          allow: ['CATEGORY:SEARCH_ENGINE'],
        }),
      ],
    });
  }

  protect(request: ArcjetNodeRequest) {
    return this.client.protect(request);
  }
}