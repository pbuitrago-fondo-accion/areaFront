import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import theme from './theme';
import RioEncabezado from './components/RioEncabezado';
import RioSubMenuModulo from './components/RioSubMenuModulo';
import { RioDialogoConfirmacion } from './components/RioDialogoConfirmacion';
import AreaList from './features/area/AreaList';

const subMenusPorRuta: Record<string, { label: string; path: string }[]> = {
    '/': [{ label: 'Areas', path: '/area' }],
    '/area': [{ label: '
        Areas', path: '/area' }],
};

function AppLayout() {
    const { pathname } = useLocation();
    const itemsSubmenu = subMenusPorRuta[pathname] ?? [];

    return (
        <>
            <RioEncabezado />
            <RioSubMenuModulo items={itemsSubmenu} />
            <Box sx={{ mt: 1 }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/area" replace />} />
                    <Route path="/area" element={<AreaList />} />
                    <Route path="*" element={<Navigate to="/area" replace />} />
                </Routes>
            </Box>
        </>
    );
}

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <RioDialogoConfirmacion>
                <BrowserRouter>
                    <AppLayout />
                </BrowserRouter>
            </RioDialogoConfirmacion>
        </ThemeProvider>
    );
}

export default App;
