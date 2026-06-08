import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  createAddress,
  deleteAddress,
  updateAddress,
} from '../../api/users';
import type { Address, AddressPayload } from '../../api/types';
import { useSnackbar } from '../../hooks/useSnackbar';
import { colors, radii } from '../../theme/palette';
import { AddressForm } from './AddressForm';

interface AddressCardProps {
  userId: number;
  address?: Address;
  isNew?: boolean;
  onCancelNew?: () => void;
}

function formatAddress(address: Address) {
  return [
    address.streetLine1,
    address.streetLine2,
    `${address.city}, ${address.state} ${address.postalCode}`,
    address.country,
  ].filter(Boolean);
}

const cardSx = {
  p: 2.5,
  borderRadius: `${radii.lg}px`,
  border: `1px solid ${colors.neutral.border}`,
  bgcolor: colors.neutral.surface,
  boxShadow: 'none',
  transition: 'border-color 150ms ease',
  '&:hover': {
    borderColor: colors.neutral.borderStrong,
  },
};

export function AddressCard({
  userId,
  address,
  isNew = false,
  onCancelNew,
}: AddressCardProps) {
  const queryClient = useQueryClient();
  const { showMessage } = useSnackbar();
  const [isEditing, setIsEditing] = useState(isNew);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const invalidateUser = () => {
    queryClient.invalidateQueries({ queryKey: ['user', userId] });
    queryClient.invalidateQueries({ queryKey: ['users'] });
  };

  const createMutation = useMutation({
    mutationFn: (payload: AddressPayload) => createAddress(userId, payload),
    onSuccess: () => {
      invalidateUser();
      showMessage('Address added');
      onCancelNew?.();
    },
    onError: (error: Error) => {
      showMessage(error.message || 'Failed to add address', 'error');
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: AddressPayload) =>
      updateAddress(userId, address!.id, payload),
    onSuccess: () => {
      invalidateUser();
      showMessage('Address updated');
      setIsEditing(false);
    },
    onError: (error: Error) => {
      showMessage(error.message || 'Failed to update address', 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteAddress(userId, address!.id),
    onSuccess: () => {
      invalidateUser();
      showMessage('Address removed');
      setDeleteOpen(false);
    },
    onError: (error: Error) => {
      showMessage(error.message || 'Failed to delete address', 'error');
    },
  });

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  if (isEditing || isNew) {
    return (
      <Paper elevation={0} sx={{ ...cardSx, bgcolor: colors.neutral.canvas }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
          {isNew ? 'New address' : 'Edit address'}
        </Typography>
        <AddressForm
          initialValues={address}
          isSubmitting={isSubmitting}
          submitLabel={isNew ? 'Add address' : 'Save changes'}
          onCancel={() => {
            if (isNew) {
              onCancelNew?.();
            } else {
              setIsEditing(false);
            }
          }}
          onSubmit={(payload) => {
            if (isNew) {
              createMutation.mutate(payload);
            } else {
              updateMutation.mutate(payload);
            }
          }}
        />
      </Paper>
    );
  }

  return (
    <>
      <Paper elevation={0} sx={cardSx}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 28,
                  height: 28,
                  borderRadius: 1.5,
                  bgcolor: colors.brand.soft,
                  color: colors.brand.primary,
                }}
              >
                <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
              </Box>
              <Chip label={address!.label} size="small" color="primary" />
            </Stack>
            {formatAddress(address!).map((line) => (
              <Typography
                key={line}
                variant="body2"
                sx={{ color: colors.neutral.body, lineHeight: 1.6 }}
              >
                {line}
              </Typography>
            ))}
          </Box>
          <Stack direction="row" spacing={0.5}>
            <IconButton
              aria-label="Edit address"
              onClick={() => setIsEditing(true)}
              size="small"
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="Delete address"
              onClick={() => setDeleteOpen(true)}
              size="small"
              sx={{
                color: colors.status.error,
                '&:hover': { bgcolor: colors.status.errorSoft },
              }}
            >
              <DeleteOutlinedIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Paper>

      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <DialogTitle sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
          Delete address?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: colors.neutral.body }}>
            This will remove the {address!.label.toLowerCase()} address for this user.
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setDeleteOpen(false)}
            variant="outlined"
            sx={{
              color: colors.neutral.body,
              borderColor: colors.neutral.borderDark,
              borderWidth: 2,
              '&:hover': { borderWidth: 2, borderColor: colors.neutral.borderStrong },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
            sx={{
              bgcolor: colors.status.error,
              '&:hover': { bgcolor: '#d94b48' },
            }}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
