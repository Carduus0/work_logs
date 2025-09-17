export interface IApiExceptionData {
  detail: string;
  instance: string;
}

export interface IApiExceptionOptions {
  status?: number;
  data?: IApiExceptionData;
}

export class ApiException extends Error {
  status?: number;
  data?: IApiExceptionData;

  constructor(message: string, options?: IApiExceptionOptions) {
    super(message);

    this.name = 'ApiException';
    this.status = options?.status;
    this.data = options?.data;
  }
}

export class AbortException extends ApiException {
  constructor(message = '', options?: IApiExceptionOptions) {
    super(message, options);

    this.name = 'AbortException';
  }
}

export class NotFoundException extends ApiException {
  constructor(message: string, options?: IApiExceptionOptions) {
    super(message, options);

    this.name = 'NotFoundException';
    this.status = options?.status || 404;
  }
}

export class UnauthorizedException extends ApiException {
  constructor(message: string, options?: IApiExceptionOptions) {
    super(message, options);

    this.name = 'UnauthorizedException';
    this.status = options?.status || 401;
  }
}

export class ForbiddenException extends ApiException {
  constructor(message: string, options?: IApiExceptionOptions) {
    super(message, options);

    this.name = 'ForbiddenException';
    this.status = options?.status || 403;
  }
}

export class ServerException extends ApiException {
  constructor(message: string, options?: IApiExceptionOptions) {
    super(message, options);

    this.name = 'ServerException';
    this.status = options?.status || 500;
  }
}
