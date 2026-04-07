import crypto from "node:crypto";

export function attachRequestContext(request, _response, next) {
  request.context = {
    requestId: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
  };

  next();
}
