import AddIcon from '@mui/icons-material/Add';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Alert,
  Box,
  Button,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../api/users';
import { AppLayout } from '../components/layout/AppLayout';
import { SectionPanel } from '../components/layout/SectionPanel';
import { CreateUserDialog } from '../components/users/CreateUserDialog';
import { colors, fonts } from '../theme/palette';

function AddressCountBadge({ count }: { count: number }) {
  const hasAddresses = count > 0;

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 28,
        height: 28,
        minWidth: 28,
        flexShrink: 0,
        borderRadius: '50%',
        fontFamily: fonts.display,
        fontSize: '0.8125rem',
        fontWeight: 600,
        lineHeight: 1,
        bgcolor: hasAddresses ? colors.brand.soft : colors.neutral.surface,
        color: hasAddresses ? colors.brand.primary : colors.neutral.heading,
        border: `1.5px solid ${hasAddresses ? colors.brand.primary : colors.neutral.body}`,
        boxShadow: hasAddresses ? 'none' : '0 0 0 1px rgba(255,255,255,0.8)',
      }}
    >
      {count}
    </Box>
  );
}

export function UserListPage() {
  const navigate = useNavigate();
  const [createOpen, setCreateOpen] = useState(false);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const addUserButton = (
    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setCreateOpen(true)}>
      Add user
    </Button>
  );

  return (
    <AppLayout
      title="Users"
      subtitle="Browse accounts and manage profile details with their linked addresses."
    >
      {isLoading && <StackSkeleton />}

      {isError && (
        <Alert severity="error">
          {(error as Error).message || 'Failed to load users'}
        </Alert>
      )}

      {!isLoading && !isError && data && data.length === 0 && (
        <SectionPanel title="No users yet" action={addUserButton}>
          <Typography sx={{ color: colors.neutral.muted, textAlign: 'center', py: 2 }}>
            No users found. Create the first account to get started.
          </Typography>
        </SectionPanel>
      )}

      {!isLoading && !isError && data && data.length > 0 && (
        <SectionPanel
          title="All accounts"
          subtitle={`${data.length} user${data.length === 1 ? '' : 's'} registered`}
          action={addUserButton}
          noPadding
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell align="center">Addresses</TableCell>
                  <TableCell align="right" />
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((user) => (
                  <TableRow
                    key={user.id}
                    hover
                    onClick={() => navigate(`/users/${user.id}`)}
                    sx={{
                      cursor: 'pointer',
                      bgcolor: colors.neutral.surface,
                      transition: 'background-color 150ms ease, box-shadow 150ms ease',
                      '&:hover': {
                        bgcolor: colors.brand.soft,
                        boxShadow: 'inset 3px 0 0 0 #6a45ff',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography sx={{ fontWeight: 600, color: colors.neutral.heading }}>
                        {user.firstName} {user.lastName}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: colors.neutral.label }}>{user.email}</TableCell>
                    <TableCell align="center">
                      <AddressCountBadge count={user.addressCount} />
                    </TableCell>
                    <TableCell align="right">
                      <ChevronRightIcon sx={{ color: colors.brand.primary, opacity: 0.7 }} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </SectionPanel>
      )}

      <CreateUserDialog open={createOpen} onClose={() => setCreateOpen(false)} />
    </AppLayout>
  );
}

function StackSkeleton() {
  return (
    <Box>
      {[1, 2, 3, 4].map((row) => (
        <Skeleton
          key={row}
          variant="rounded"
          height={56}
          sx={{ mb: 1, borderRadius: 3, bgcolor: colors.neutral.border }}
        />
      ))}
    </Box>
  );
}
