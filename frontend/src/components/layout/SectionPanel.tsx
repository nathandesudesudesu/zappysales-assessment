import { Box, Paper, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { colors, shadows } from '../../theme/palette';

interface SectionPanelProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  noPadding?: boolean;
}

export function SectionPanel({
  title,
  subtitle,
  action,
  children,
  noPadding = false,
}: SectionPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: shadows.panel,
        bgcolor: colors.neutral.surface,
      }}
    >
      {(title || action) && (
        <Box
          sx={{
            px: 3,
            py: 2.25,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 2,
            borderBottom: `1px solid ${colors.neutral.border}`,
            bgcolor: colors.neutral.canvas,
          }}
        >
          <Box>
            {title && (
              <Typography variant="h6" sx={{ color: colors.neutral.heading, mb: subtitle ? 0.5 : 0 }}>
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body2" sx={{ color: colors.neutral.muted }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {action}
        </Box>
      )}
      <Box sx={{ p: noPadding ? 0 : 3 }}>{children}</Box>
    </Paper>
  );
}
