import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { ArcjetNodeRequest } from '@arcjet/node';
import { ArcjetService } from '../../lib/arcjet/arcjet.service.js';

@Injectable()
export class ArcjetGuard implements CanActivate {
  constructor(private readonly arcjetService: ArcjetService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<ArcjetNodeRequest>();
    const decision = await this.arcjetService.protect(request);

    if (decision.isDenied()) {
      throw new ForbiddenException('Forbidden');
    }

    return true;
  }
}