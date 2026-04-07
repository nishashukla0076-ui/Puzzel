import { AppError } from "../errors/AppError.js";

export function validateCreateGameRequest(body) {
  if (!body || typeof body !== "object") {
    throw new AppError("Request body must be a JSON object.", 400);
  }
}

export function validateRevealRequest(body) {
  if (!body || typeof body !== "object") {
    throw new AppError("Request body must be a JSON object.", 400);
  }
}
