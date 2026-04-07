import { AppError } from "../errors/AppError.js";

export function notFoundHandler(_request, _response, next) {
  next(new AppError("Resource not found.", 404));
}

export function errorHandler(error, _request, response, _next) {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const payload = {
    error: {
      message:
        error instanceof AppError
          ? error.message
          : "Unexpected server error.",
    },
  };

  if (error instanceof AppError && error.details) {
    payload.error.details = error.details;
  }

  response.status(statusCode).json(payload);
}
