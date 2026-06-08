import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Link,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { fetchUser } from '../api/users';
import { AppLayout } from '../components/layout/AppLayout';
import { AddressCard } from '../components/users/AddressCard';
import { ProfileForm } from '../components/users/ProfileForm';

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
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link component={RouterLink} underline="hover" color="inherit" to="/users">
          Users
        </Link>
        <Typography color="text.primary">
          {data ? `${data.firstName} ${data.lastName}` : 'Loading...'}
        </Typography>
      </Breadcrumbs>

      <Button
        component={RouterLink}
        to="/users"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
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
          <Box>
            <Typography variant="h4" gutterBottom>
              {data.firstName} {data.lastName}
            </Typography>
            <Typography color="text.secondary">{data.email}</Typography>
          </Box>

          <ProfileForm user={data} />

          <Box>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                mb: 2,
                justifyContent: 'space-between',
                alignItems: { xs: 'stretch', sm: 'center' },
              }}
            >
              <Box>
                <Typography variant="h5" gutterBottom>
                  Addresses
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  One user can have multiple addresses. Add, edit, or remove them here.
                </Typography>
              </Box>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setShowNewAddress(true)}
                disabled={showNewAddress}
              >
                Add address
              </Button>
            </Stack>

            <Stack spacing={2}>
              {showNewAddress && (
                <AddressCard
                  userId={data.id}
                  isNew
                  onCancelNew={() => setShowNewAddress(false)}
                />
              )}

              {data.addresses.length === 0 && !showNewAddress && (
                <Alert severity="info">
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
          </Box>
        </Stack>
      )}
    </AppLayout>
  );
}

function DetailSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="text" width={280} height={48} />
      <Skeleton variant="rounded" height={220} />
      <Skeleton variant="rounded" height={160} />
      <Skeleton variant="rounded" height={160} />
    </Stack>
  );
}
