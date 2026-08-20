import { generalApiSlice } from '../../app/generalApiSlice';
import type { Area, AreaRequest } from './types';

export const areaApi = generalApiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAreas: builder.query<Area[], void>({
            query: () => 'api/Area',
            providesTags: ['Area'],
        }),
        createArea: builder.mutation<Area, AreaRequest>({
            query: (body) => ({
                url: 'api/Area',
                method: 'POST',
                body: {
                    AreaId: body.areaId,
                    AreaNombre: body.areaNombre,
                    DireccionId: body.direccionId,
                    AreaOrden: body.areaOrden,
                    UsuarioId: body.usuarioId,
                },
            }),
            invalidatesTags: ['Area'],
        }),
        updateArea: builder.mutation<Area, AreaRequest>({
            query: (body) => ({
                url: `api/Area/${body.areaId}`,
                method: 'PUT',
                body: {
                    AreaId: body.areaId,
                    AreaNombre: body.areaNombre,
                    DireccionId: body.direccionId,
                    AreaOrden: body.areaOrden,
                    UsuarioId: body.usuarioId,
                },
            }),
            invalidatesTags: ['Area'],
        }),
        deleteArea: builder.mutation<void, number>({
            query: (id) => ({ url: `api/Area/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Area'],
        }),
    }),
});

export const {
    useGetAreasQuery,
    useCreateAreaMutation,
    useUpdateAreaMutation,
    useDeleteAreaMutation,
} = areaApi;
