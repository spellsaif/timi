export type TimiErrorCode =
| 'BAD_INPUT'
| 'UNAUTHORIZED'
| 'FORBIDDEN'
| 'NOT_FOUND'
| 'CONFLICT'
| 'RATE_LIMITED'
| 'BAD_OUTPUT'
| 'PROTOCOL_ERROR'
| 'INTERNAL_ERROR'

export interface TimiErrorOptions<TData = unknown> {
    status?: number
    data?: TData
    cause?: unknown
}

export class TimiError<TCode extends TimiErrorCode = TimiErrorCode, TData = unknown> extends Error {
    readonly name = 'TimiError'
    readonly code: TCode
    readonly status: number
    readonly data: TData | undefined

    constructor(code: TCode, message: string, options: TimiErrorOptions<TData> = {}) {
        super(message,{cause: options.cause})
        this.code = code
        this.status = options.status ?? 500
        this.data = options.data
    }
}

const statusFor = (code: TimiErrorCode): number => {
        switch(code) {
            case 'BAD_INPUT': return 400
            case 'UNAUTHORIZED': return 401
            case 'FORBIDDEN': return 403
            case 'NOT_FOUND': return 404
            case 'CONFLICT': return 409
            case 'RATE_LIMITED': return 429
            case 'BAD_OUTPUT': return 500
            case 'PROTOCOL_ERROR': return 400
            case 'INTERNAL_ERROR': return 500
    }
}

export interface SerializedTimiError {
    code: TimiErrorCode
    message: string
    data?: unknown
}

export function serializeError(error: unknown): SerializedTimiError {
    if (error instanceof TimiError) {
        return { code: error.code, message: error.message, ...(error.data === undefined ? {} : { data: error.data})}
    }

    return { code: 'INTERNAL_ERROR', message: 'Internal server error' }
}

export function deserializeError(input: SerializedTimiError): TimiError {
    return new TimiError(input.code, input.message, { data: input.data })
}