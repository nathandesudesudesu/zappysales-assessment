import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import {
  Alert,
  Breadcrumbs,
  Button,
  Link,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { fetchUser } from '../api/users';
import { AppLayout } from '../components/layout/AppLayout';
import { SectionPanel } from '../components/layout/SectionPanel';
import { AddressCard } from '../components/users/AddressCard';
import { ProfileForm } from '../components/users/ProfileForm';
import { colors, shadows } from '../theme/palette';

export function UserDetailPage() {
  const { userId } = useParams();
  const parsedUserId = Number(userId);
  const [showNewAddress, setShowNewAddress] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user', parsedUserId],
    queryFn: () => fetchUser(parsedUserId),
    enabled: Number.isFinite(parsedUserId),
  });

  if (!Number.isFinite(parsedUserId)) {
    return (
      <AppLayout title="User not found">
        <Alert severity="error">Invalid user id.</Alert>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Breadcrumbs sx={{ mb: 2, '& .MuiTypography-root': { fontSize: '0.875rem' } }}>
        <Link
          component={RouterLink}
          underline="hover"
          to="/users"
          sx={{ color: colors.neutral.muted, fontWeight: 500 }}
        >
          Users
        </Link>
        <Typography sx={{ color: colors.neutral.heading, fontWeight: 600 }}>
          {data ? `${data.firstName} ${data.lastName}` : 'Loading...'}
        </Typography>
      </Breadcrumbs>

      <Button
        component={RouterLink}
        to="/users"
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{
          mb: 3,
          color: colors.neutral.body,
          borderColor: colors.neutral.borderDark,
          borderWidth: 2,
          bgcolor: colors.neutral.surface,
          '&:hover': {
            bgcolor: colors.neutral.canvas,
            borderColor: colors.neutral.borderStrong,
            borderWidth: 2,
          },
        }}
      >
        Back to users
      </Button>

      {isLoading && <DetailSkeleton />}

      {isError && (
        <Alert severity="error">
          {(error as Error).message || 'Failed to load user'}
        </Alert>
      )}

      {data && (
        <Stack spacing={3}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, md: 3.5 },
              borderRadius: 3,
              boxShadow: shadows.panel,
              background: `linear-gradient(135deg, ${colors.neutral.surface} 0%, ${colors.brand.soft} 100%)`,
            }}
          >
            <Typography variant="h4" className="gradient-heading" gutterBottom>
              {data.firstName} {data.lastName}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <EmailOutlinedIcon sx={{ fontSize: 18, color: colors.brand.primary }} />
              <Typography sx={{ color: colors.neutral.label }}>{data.email}</Typography>
            </Stack>
          </Paper>

          <ProfileForm user={data} />

          <SectionPanel
            title="Addresses"
            subtitle="One user can have multiple addresses. Add, edit, or remove them here."
            action={
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setShowNewAddress(true)}
                disabled={showNewAddress}
              >
                Add address
              </Button>
            }
          >
            <Stack spacing={2}>
              {showNewAddress && (
                <AddressCard
                  userId={data.id}
                  isNew
                  onCancelNew={() => setShowNewAddress(false)}
                />
              )}

              {data.addresses.length === 0 && !showNewAddress && (
                <Alert severity="info" sx={{ border: `1px solid ${colors.brand.muted}44` }}>
                  No addresses yet. Add one to get started.
                </Alert>
              )}

              {data.addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  userId={data.id}
                  address={address}
                />
              ))}
            </Stack>
          </SectionPanel>
        </Stack>
      )}
    </AppLayout>
  );
}

function DetailSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="rounded" height={120} sx={{ borderRadius: 3 }} />
      <Skeleton variant="rounded" height={220} sx={{ borderRadius: 3 }} />
      <Skeleton variant="rounded" height={200} sx={{ borderRadius: 3 }} />
    </Stack>
  );
}
