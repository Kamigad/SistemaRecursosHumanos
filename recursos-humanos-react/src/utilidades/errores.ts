import axios from "axios";

const MENSAJE_INESPERADO = "Error inesperado y la solicitud no pudo ser procesada";

export function obtenerMensajeError(error: unknown): string {

    if (axios.isAxiosError(error)) {
        if (error.response) {
            return error.response.data?.mensaje ?? MENSAJE_INESPERADO;
        }
        return "No se pudo conectar con el servidor";
    }
    return MENSAJE_INESPERADO;
}