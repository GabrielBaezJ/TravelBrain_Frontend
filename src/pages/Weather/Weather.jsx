import {
  Box,
  Container,
  Typography,
  Paper,
} from '@mui/material';
import { CloudQueue } from '@mui/icons-material';

const Weather = () => {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
      <Container maxWidth="xl">
        <Paper
          sx={{
            p: 8,
            textAlign: 'center',
            borderRadius: 3,
          }}
        >
          <CloudQueue sx={{ fontSize: 100, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Consultar Clima
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Funcionalidad en desarrollo...
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Weather;
