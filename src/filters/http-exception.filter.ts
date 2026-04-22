import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Request, Response } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const statuCode = exception.getStatus();
    const exceptionResponse = exception.getResponse() as { message: string[] | string };
    const message = Array.isArray(exceptionResponse.message) ? exceptionResponse.message : [exceptionResponse.message];
    const messages = message.map((msg) => ({message: msg}))
    
    // Get Field Error
    const fieldErrors = exception.getResponse() as { message: string[] | string; field: string };
    console.log("fieldErrors", fieldErrors);
    
    response.status(statuCode).json({
        success: false,
        errors: messages,
        timestamp: new Date().toISOString(),
        path: request.url,
    })
  }
}