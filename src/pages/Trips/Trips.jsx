import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Add,
  FlightTakeoff,
  LocationOn,
  CalendarToday,
  Edit,
  Delete,
  Visibility,
} from '@mui/icons-material';

const Trips = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    // Aquí cargarías los viajes desde la API
    setTrips([
      {
        id: 1,
        title: 'Viaje a París',
        destination: 'París, Francia',
        startDate: '2026-03-15',
        endDate: '2026-03-22',
        budget: 2500,
        status: 'active',
      },
      {
        id: 2,
        title: 'Tour por Italia',
        destination: 'Roma, Italia',
        startDate: '2026-05-10',
        endDate: '2026-05-20',
        budget: 3200,
        status: 'planned',
      },
      {
        id: 3,
        title: 'Aventura en Japón',
        destination: 'Tokyo, Japón',
        startDate: '2026-07-01',
        endDate: '2026-07-14',
        budget: 4500,
        status: 'planned',
      },
    ]);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'planned':
        return 'primary';
      case 'completed':
        return 'default';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'En curso';
      case 'planned':
        return 'Planificado';
      case 'completed':
        return 'Completado';
      default:
        return status;
    }
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
      <Container maxWidth="xl">
        <Paper
          sx={{
            p: 3,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Mis Viajes
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                Gestiona todos tus viajes y planifica nuevas aventuras
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              onClick={() => navigate('/trips/create')}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
              }}
            >
              Nuevo Viaje
            </Button>
          </Box>
        </Paper>

        <Grid container spacing={3}>
          {trips.map((trip) => (
            <Grid item xs={12} md={6} lg={4} key={trip.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                    <Typography variant="h5" fontWeight={600}>
                      {trip.title}
                    </Typography>
                    <Chip
                      label={getStatusLabel(trip.status)}
                      color={getStatusColor(trip.status)}
                      size="small"
                    />
                  </Box>

                  <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <LocationOn color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      {trip.destination}
                    </Typography>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <CalendarToday color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      {new Date(trip.startDate).toLocaleDateString()} -{' '}
                      {new Date(trip.endDate).toLocaleDateString()}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      p: 2,
                      bgcolor: 'primary.main',
                      color: 'white',
                      borderRadius: 2,
                      textAlign: 'center',
                    }}
                  >
                    <Typography variant="h6" fontWeight={600}>
                      ${trip.budget.toLocaleString()}
                    </Typography>
                    <Typography variant="caption">Presupuesto</Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => navigate(`/trips/${trip.id}`)}
                  >
                    Ver Detalles
                  </Button>
                  <IconButton size="small" color="primary">
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <Delete fontSize="small" />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}

          {trips.length === 0 && (
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 8,
                  textAlign: 'center',
                  bgcolor: 'background.default',
                }}
              >
                <FlightTakeoff sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h5" gutterBottom color="text.secondary">
                  No tienes viajes planificados
                </Typography>
                <Typography variant="body1" color="text.secondary" mb={3}>
                  ¡Comienza a planear tu próxima aventura ahora!
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Add />}
                  onClick={() => navigate('/trips/create')}
                >
                  Crear Primer Viaje
                </Button>
              </Paper>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default Trips;
