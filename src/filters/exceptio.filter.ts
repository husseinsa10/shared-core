import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from "@nestjs/common";
import { Response, Request } from "express";

enum ErrorCode {
    INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
    BAD_REQUEST = 'BAD_REQUEST',
    UNAUTHORIZED = 'UNAUTHORIZED',
    FORBIDDEN = 'FORBIDDEN',
    NOT_FOUND = 'NOT_FOUND',
    METHOD_NOT_ALLOWED = 'METHOD_NOT_ALLOWED',
    CONFLICT = 'CONFLICT',
}

enum ErrorMessage {
    INTERNAL_SERVER_ERROR = 'Internal server error',
    BAD_REQUEST = 'Bad request',
    UNAUTHORIZED = 'Unauthorized',
    FORBIDDEN = 'Forbidden',
    NOT_FOUND = 'Not found',
    METHOD_NOT_ALLOWED = 'Method not allowed',
    CONFLICT = 'Conflict',
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(HttpExceptionFilter.name);

    private readonly errorCodes = ErrorCode;
    private readonly errorMessages = ErrorMessage;
    
    private statusCode : number = HttpStatus.INTERNAL_SERVER_ERROR;
    private message : string = ErrorMessage.INTERNAL_SERVER_ERROR;
    private error : string | object | null = null;

    catch(exception: unknown, host: ArgumentsHost): void {

        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        if(exception instanceof HttpException) {
            this.statusCode = exception.getStatus();
            this.message = exception.message;
            this.error = exception.getResponse();
        }

        // response.status(statusCode).json({})
        
    }

    private normalizeException(exception: HttpException): any {
        return {
         
        }
    }
}