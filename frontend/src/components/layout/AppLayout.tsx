import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import {
  AppBar,
  Box,
  Container,
  Toolbar,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import { colors } from '../../theme/palette';

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AppLayout({ children, title, subtitle }: AppLayoutProps) {
  return (
    <Box className="app-canvas" sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <AppBar position="sticky" color="inherit" elevation={0}>
        <Toolbar sx={{ gap: 1.5, minHeight: { xs: 56, md: 64 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: colors.brand.soft,
              color: colors.brand.primary,
            }}
          >
            <AdminPanelSettingsOutlinedIcon fontSize="small" />
          </Box>
          <Typography
            component={RouterLink}
            to="/users"
            variant="h6"
            sx={{
              textDecoration: 'none',
              fontWeight: 700,
              color: colors.neutral.heading,
              letterSpacing: '-0.01em',
            }}
          >
            User Admin
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 4 } }}>
        {(title || subtitle) && (
          <Box sx={{ mb: 3.5 }}>
            {title && (
              <Typography
                variant="h4"
                gutterBottom
                sx={{
                  mb: subtitle ? 1 : 0,
                  color: colors.neutral.heading,
                  fontWeight: 700,
                }}
              >
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body1" sx={{ color: colors.neutral.label, maxWidth: 560 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
        )}
        {children}
      </Container>
    </Box>
  );
}
