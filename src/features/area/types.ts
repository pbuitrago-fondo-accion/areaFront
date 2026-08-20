export interface Area {
    [key: string]: unknown;
    areaId: number;
    areaNombre: string;
    direccionId: number;
    areaOrden: number;
    usuarioId: number;
    logCreacionUsuarioId: number;
    logCreacionFecha: string;
    logModificacionUsuarioId: number | null;
    logModificacionFecha: string | null;
}

export interface AreaRequest {
    areaId: number;
    areaNombre: string;
    direccionId: number;
    areaOrden: number;
    usuarioId: number;
}
