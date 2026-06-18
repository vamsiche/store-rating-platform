import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Helper to easily grab the logged-in user inside any controller
export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);