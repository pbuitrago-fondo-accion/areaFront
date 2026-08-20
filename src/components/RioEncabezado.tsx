import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

function RioEncabezado() {
    const usuario = 'pbuitrago';

    return (
        <AppBar position="static" sx={{ bgcolor: '#065f46' }}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white' }}>
                    <Box component="img" src={logo} alt="RIO" sx={{ width: 30 }} />
                    <Typography variant="h6" sx={{ ml: 1, fontWeight: 'bold' }}>
                        RIO
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button startIcon={<PersonIcon />} sx={{ color: 'white', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}>
                        {usuario}
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default RioEncabezado;
