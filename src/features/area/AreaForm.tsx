import { useState } from 'react';
import {
    DialogTitle, DialogContent, DialogActions,
    TextField, Button, IconButton, Box, Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SaveIcon from '@mui/icons-material/Save';
import type { Area, AreaRequest } from './types';

interface AreaFormProps {
    area: Area | null;
    onCancelar: () => void;
    onGuardar: (data: AreaRequest, esEditar: boolean) => Promise<void>;
}

const EMPTY: AreaRequest = { areaId: 0, areaNombre: '', direccionId: 0, areaOrden: 0, usuarioId: 0 };

function mapToRequest(a: Area): AreaRequest {
    return {
        areaId: a.areaId,
        areaNombre: a.areaNombre,
        direccionId: a.direccionId,
        areaOrden: a.areaOrden,
        usuarioId: a.usuarioId,
    };
}

export default function AreaForm({ area, onCancelar, onGuardar }: AreaFormProps) {
    const esEditar = !!area;
    const [form, setForm] = useState<AreaRequest>(area ? mapToRequest(area) : EMPTY);
    const [errores, setErrores] = useState<Partial<Record<keyof AreaRequest, string>>>({});
    const [guardando, setGuardando] = useState(false);

    const set = (field: keyof AreaRequest, value: string | number) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errores[field]) setErrores((prev) => ({ ...prev, [field]: undefined }));
    };

    const validar = () => {
        const next: Partial<Record<keyof AreaRequest, string>> = {};
        if (!form.areaId) next.areaId = 'Obligatorio';
        if (!form.areaNombre.trim()) next.areaNombre = 'Obligatorio';
        if (!form.direccionId) next.direccionId = 'Obligatorio';
        if (!form.usuarioId) next.usuarioId = 'Obligatorio';
        setErrores(next);
        return Object.keys(next).length === 0;
    };

    const handleGuardar = async () => {
        if (!validar()) return;
        setGuardando(true);
        try { await onGuardar(form, esEditar); } finally { setGuardando(false); }
    };

    return (
        <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#065f46', color: 'white', py: 2, px: 3 }}>
                <Typography variant="h6" component="span" sx={{ fontWeight: 400 }}>
                    {esEditar ? 'Editar Área' : 'Crear Área'}
                </Typography>
                <IconButton onClick={onCancelar} size="small" sx={{ color: 'white', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%' }}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
                    <TextField
                        label="Código de Área"
                        required
                        size="small"
                        fullWidth
                        type="number"
                        placeholder="Código del área"
                        value={form.areaId || ''}
                        onChange={(e) => set('areaId', Number(e.target.value))}
                        error={!!errores.areaId}
                        helperText={errores.areaId}
                        slotProps={{ inputLabel: { shrink: true } }}
                        disabled={esEditar}
                    />
                    <TextField
                        label="Nombre"
                        required
                        size="small"
                        fullWidth
                        placeholder="Nombre del área"
                        value={form.areaNombre}
                        onChange={(e) => set('areaNombre', e.target.value)}
                        error={!!errores.areaNombre}
                        helperText={errores.areaNombre}
                        slotProps={{ inputLabel: { shrink: true } }}
                    />
                    <TextField
                        label="Dirección ID"
                        required
                        size="small"
                        fullWidth
                        type="number"
                        placeholder="ID de la dirección"
                        value={form.direccionId || ''}
                        onChange={(e) => set('direccionId', Number(e.target.value))}
                        error={!!errores.direccionId}
                        helperText={errores.direccionId}
                        slotProps={{ inputLabel: { shrink: true } }}
                    />
                    <TextField
                        label="Orden"
                        size="small"
                        fullWidth
                        type="number"
                        placeholder="Orden del área"
                        value={form.areaOrden || ''}
                        onChange={(e) => set('areaOrden', Number(e.target.value))}
                        error={!!errores.areaOrden}
                        helperText={errores.areaOrden}
                        slotProps={{ inputLabel: { shrink: true } }}
                    />
                    <TextField
                        label="Usuario ID"
                        required
                        size="small"
                        fullWidth
                        type="number"
                        placeholder="ID del usuario"
                        value={form.usuarioId || ''}
                        onChange={(e) => set('usuarioId', Number(e.target.value))}
                        error={!!errores.usuarioId}
                        helperText={errores.usuarioId}
                        slotProps={{ inputLabel: { shrink: true } }}
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button variant="contained" color="success" startIcon={<SaveIcon />} onClick={handleGuardar} disabled={guardando}>
                    {guardando ? 'Guardando...' : 'Guardar'}
                </Button>
                <Button variant="outlined" color="inherit" onClick={onCancelar} disabled={guardando}>
                    Cancelar
                </Button>
            </DialogActions>
        </>
    );
}
