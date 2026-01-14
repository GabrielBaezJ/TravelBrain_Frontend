import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import api from '../services/api';

const GoogleLoginButton = ({ onSuccess, onError }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (!clientId) {
      console.error('VITE_GOOGLE_CLIENT_ID no está configurado');
      return;
    }

    // Inicializar Google Identity Services
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredentialResponse,
      });

      // Renderizar el botón
      window.google.accounts.id.renderButton(
        buttonRef.current,
        {
          theme: 'outline',
          size: 'large',
          width: '100%',
          text: 'continue_with',
          shape: 'rectangular',
        }
      );
    }
  }, []);

  const handleCredentialResponse = async (response) => {
    try {
      // Enviar el credential (JWT token de Google) al backend
      const result = await api.post('/auth/google-login', {
        credential: response.credential,
      });

      if (result.data.success) {
        // Guardar usuario y llamar callback de éxito
        onSuccess(result.data.user);
      } else {
        onError(result.data.message || 'Error al iniciar sesión con Google');
      }
    } catch (error) {
      console.error('Error en Google login:', error);
      onError(error.response?.data?.message || 'Error al iniciar sesión con Google');
    }
  };

  return (
    <Box
      ref={buttonRef}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        '& > div': {
          width: '100% !important',
        },
      }}
    />
  );
};

export default GoogleLoginButton;
