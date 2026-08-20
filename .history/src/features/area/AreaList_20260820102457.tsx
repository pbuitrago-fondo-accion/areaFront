import { useState } from 'react';
import { Box, CircularProgress, Alert, Dialog } from '@mui/material';
import RioDataTable from '../../components/RioDataTable';
import { useConfirm } from '../../hooks/useConfirm';
import {
    useGetAreasQuery,
    useCreateAreaMutation,
    useUpdateAreaMutation,
    useDeleteAreaMutation,
} from './areaApi';
import type { Area, AreaRequest } from './types';
import AreaForm from './AreaForm';

const columnas = [
    { campo: 'areaId' as const, encabezado: 'ID', anchoFijo: 60, align: 'center' as const, alignEncabezado: 'center' as const },
    { campo: 'areaNombre' as const, encabezado: 'Nombre' },
    { campo: 'direccionId' as const, encabezado: 'Dirección ID', anchoFijo: 120, align: 'center' as const, alignEncabezado: 'center' as const },
    { campo: 'areaOrden' as const, encabezado: 'Orden', anchoFijo: 80, align: 'center' as const, alignEncabezado: 'center' as const },
    { campo: 'usuarioId' as const, encabezado: 'Usuario ID', anchoFijo: 110, align: 'center' as const, alignEncabezado: 'center' as const },
] satisfies {
    campo: keyof Area;
    encabezado: string;
    render?: (valor: unknown, fila: unknown) => React.ReactNode;
    anchoFijo?: number;
    align?: 'left' | 'center' | 'right';
    alignEncabezado?: 'left' | 'center' | 'right';
}[];

export default function AreaList() {
    const { data: areas, isLoading, isError } = useGetAreasQuery();
    const [createArea] = useCreateAreaMutation();
    const [updateArea] = useUpdateAreaMutation();
    const [deleteArea] = useDeleteAreaMutation();
    const confirmar = useConfirm();

    const [dialogoAbierto, setDialogoAbierto] = useState(false);
    const [areaSeleccionada, setAreaSeleccionada] = useState<Area | null>(null);

    const cerrarDialogo = () => { setDialogoAbierto(false); setAreaSeleccionada(null); };
    const handleCrear = () => { setAreaSeleccionada(null); setDialogoAbierto(true); };
    const handleEditar = (fila: Area) => { setAreaSeleccionada(fila); setDialogoAbierto(true); };

    const handleEliminar = async (fila: Area) => {
        const confirmado = await confirmar({
            header: 'Confirmar eliminación',
            message: `¿Está seguro de eliminar el área "${fila.areaNombre}"? Esta acción no se puede deshacer.`,
        });
        if (confirmado) await deleteArea(fila.areaId);
    };

    const handleGuardar = async (data: AreaRequest, esEditar: boolean) => {
        if (esEditar) await updateArea(data);
        else await createArea(data);
        cerrarDialogo();
    };

    return (
        <Box sx={{ p: 2 }}>
            {isLoading && <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>}
            {isError && <Alert severity="error">No se pudieron cargar las áreas.</Alert>}
            {!isLoading && !isError && (
                <RioDataTable
                    titulo="Areas"
                    mensajeVacio="No hay áreas registradas."
                    columnas={columnas}
                    datos={areas ?? []}
                    dataKey="areaId"
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                    onCrear={handleCrear}
                    labelCrear="Crear Área"
                    exportarNombreArchivo="Areas"
                />
            )}
            <Dialog
                open={dialogoAbierto}
                onClose={cerrarDialogo}
                maxWidth="xs"
                fullWidth
            >
                <AreaForm
                    key={areaSeleccionada?.areaId ?? 'nuevo'}
                    area={areaSeleccionada}
                    onCancelar={cerrarDialogo}
                    onGuardar={handleGuardar}
                />
            </Dialog>
        </Box>
    );
}
