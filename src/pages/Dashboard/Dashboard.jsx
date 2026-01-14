import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Paper,
  Avatar,
  IconButton,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  FlightTakeoff,
  Add,
  Explore,
  CloudQueue,
  TrendingUp,
  FavoriteBorder,
  ArrowForward,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTrips: 0,
    activeTrips: 0,
    destinations: 0,
    favorites: 0,
  });

  const quickActions = [
    {
      title: 'Crear Nuevo Viaje',
      description: 'Planifica tu próxima aventura',
      icon: <Add fontSize="large" />,
      color: '#667eea',
      action: () => navigate('/trips/create'),
    },
    {
      title: 'Explorar Destinos',
      description: 'Descubre lugares increíbles',
      icon: <Explore fontSize="large" />,
      color: '#764ba2',
      action: () => navigate('/destinations'),
    },
    {
      title: 'Consultar Clima',
      description: 'Revisa el pronóstico del tiempo',
      icon: <CloudQueue fontSize="large" />,
      color: '#f093fb',
      action: () => navigate('/weather'),
    },
    {
      title: 'Mis Favoritos',
      description: 'Ver rutas guardadas',
      icon: <FavoriteBorder fontSize="large" />,
      color: '#4facfe',
      action: () => navigate('/trips'),
    },
  ];

  const recentActivity = [
    {
      title: 'Viaje a París planificado',
      time: 'Hace 2 horas',
      status: 'active',
    },
    {
      title: 'Destino guardado: Tokyo',
      time: 'Hace 1 día',
      status: 'saved',
    },
    {
      title: 'Itinerario completado: Roma',
      time: 'Hace 3 días',
      status: 'completed',
    },
  ];

  useEffect(() => {
    // Aquí cargarías las estadísticas del usuario desde la API
    setStats({
      totalTrips: 12,
      activeTrips: 3,
      destinations: 24,
      favorites: 8,
    });
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
        color: 'white',
        transition: 'transform 0.3s',
        '&:hover': {
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
              {title}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              p: 2,
              display: 'flex',
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: 'calc(100vh - 64px)', py: 4 }}>
      <Container maxWidth="xl">
        {/* Welcome Section */}
        <Paper
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                ¡Hola, {user?.name || 'Viajero'}! 👋
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Bienvenido a tu panel de control. ¿Listo para planear tu próxima aventura?
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign={{ xs: 'left', md: 'right' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<FlightTakeoff />}
                onClick={() => navigate('/trips/create')}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.9)',
                  },
                }}
              >
                Crear Viaje
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* Stats Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Viajes Totales"
              value={stats.totalTrips}
              icon={<FlightTakeoff fontSize="large" />}
              color="#667eea"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Viajes Activos"
              value={stats.activeTrips}
              icon={<TrendingUp fontSize="large" />}
              color="#764ba2"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Destinos Visitados"
              value={stats.destinations}
              icon={<Explore fontSize="large" />}
              color="#f093fb"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Favoritos"
              value={stats.favorites}
              icon={<FavoriteBorder fontSize="large" />}
              color="#4facfe"
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Quick Actions */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Acciones Rápidas
              </Typography>
              <Grid container spacing={2}>
                {quickActions.map((action, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 6,
                        },
                      }}
                      onClick={action.action}
                    >
                      <CardContent>
                        <Box display="flex" alignItems="center" gap={2}>
                          <Box
                            sx={{
                              bgcolor: `${action.color}20`,
                              color: action.color,
                              borderRadius: 2,
                              p: 1.5,
                              display: 'flex',
                            }}
                          >
                            {action.icon}
                          </Box>
                          <Box flex={1}>
                            <Typography variant="h6" fontWeight={600}>
                              {action.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {action.description}
                            </Typography>
                          </Box>
                          <ArrowForward color="action" />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} lg={4}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Actividad Reciente
              </Typography>
              <Box>
                {recentActivity.map((activity, index) => (
                  <Box
                    key={index}
                    sx={{
                      p: 2,
                      mb: 2,
                      bgcolor: 'background.default',
                      borderRadius: 2,
                      '&:last-child': { mb: 0 },
                    }}
                  >
                    <Box display="flex" justifyContent="space-between" alignItems="start">
                      <Box flex={1}>
                        <Typography variant="body1" fontWeight={500}>
                          {activity.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                      <Chip
                        label={activity.status}
                        size="small"
                        color={
                          activity.status === 'active'
                            ? 'primary'
                            : activity.status === 'completed'
                            ? 'success'
                            : 'default'
                        }
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => navigate('/trips')}
              >
                Ver Todo
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;
