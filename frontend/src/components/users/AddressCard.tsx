import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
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
import { AddressForm } from './AddressForm';

interface AddressCardProps {
  userId: number;
  address?: Address;
  isNew?: boolean;
  onCancelNew?: () => void;
}

function formatAddress(address: Address) {
  const lines = [
    address.streetLine1,
    address.streetLine2,
    `${address.city}, ${address.state} ${address.postalCode}`,
    address.country,
  ].filter(Boolean);

  return lines;
}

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
      <Card variant="outlined">
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }} gutterBottom>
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
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Stack
            direction="row"
            sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}
          >
            <Box>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: 'center', mb: 1 }}
              >
                <LocationOnOutlinedIcon color="primary" fontSize="small" />
                <Chip label={address!.label} size="small" color="primary" variant="outlined" />
              </Stack>
              {formatAddress(address!).map((line) => (
                <Typography key={line} variant="body2" color="text.secondary">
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
                color="error"
              >
                <DeleteOutlinedIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <DialogTitle>Delete address?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will remove the {address!.label.toLowerCase()} address for this user.
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
