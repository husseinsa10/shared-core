import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    meta?: Meta;
    timestamp: string;
    statusCode: number;
  }

interface Meta {
    total : number;
    page : number;
    limit : number;
    pageCount : number;
    totalPages : number;
    hasPreviousPage : boolean;
    hasNextPage : boolean;
}

export class TransformInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        const response = context.switchToHttp().getResponse();
        return next.handle().pipe(
            map((data: any) => {
                    const statusCode = response.statusCode;
                    return this.transformResponse(data, statusCode);
            })
        );
    }

    private transformResponse(data: any, statusCode: number): ApiResponse<any> {
        const response: ApiResponse<any> = {
            success : true,
            message : data?.message ?? 'Request successful',
            data : data?.data ?? data, 
            meta: data?.meta ?? null,
            timestamp : new Date().toISOString(),
            statusCode : statusCode,
        };
        return response;
    }
}