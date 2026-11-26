import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { describe, expect, it, jest } from '@jest/globals';
import type { ArcjetDecision, ArcjetNodeRequest } from '@arcjet/node';
import { ArcjetService } from '../../lib/arcjet/arcjet.service.js';
import { ArcjetGuard } from './arcjet.guard.js';

describe('ArcjetGuard', () => {
  const request = {} as ArcjetNodeRequest;
  const context = {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
  const createGuard = (isDenied: boolean) => {
    const protect = jest
      .fn<ArcjetService['protect']>()
      .mockResolvedValue({ isDenied: () => isDenied } as unknown as ArcjetDecision);

    return {
      guard: new ArcjetGuard({ protect } as unknown as ArcjetService),
      protect,
    };
  };

  it('allows requests Arcjet does not deny', async () => {
    const { guard, protect } = createGuard(false);

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(protect).toHaveBeenCalledWith(request);
  });

  it('rejects requests Arcjet denies', async () => {
    const { guard } = createGuard(true);

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });
});