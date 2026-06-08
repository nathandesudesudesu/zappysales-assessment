import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../../api/users';
import type { UserUpdatePayload } from '../../api/types';
import { useSnackbar } from '../../hooks/useSnackbar';
import { colors } from '../../theme/palette';

interface CreateUserDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateUserDialog({ open, onClose }: CreateUserDialogProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showMessage } = useSnackbar();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserUpdatePayload>({
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
    },
  });

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showMessage('User created successfully');
      reset();
      onClose();
      navigate(`/users/${user.id}`);
    },
    onError: (error: Error) => {
      showMessage(error.message || 'Failed to create user', 'error');
    },
  });

  const handleClose = () => {
    if (!mutation.isPending) {
      reset();
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
        Add new user
      </DialogTitle>
      <Box component="form" onSubmit={handleSubmit((data) => mutation.mutate(data))}>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 0.5 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="First name"
                fullWidth
                autoFocus
                {...register('firstName', { required: 'First name is required' })}
                error={Boolean(errors.firstName)}
                helperText={errors.firstName?.message}
              />
              <TextField
                label="Last name"
                fullWidth
                {...register('lastName', { required: 'Last name is required' })}
                error={Boolean(errors.lastName)}
                helperText={errors.lastName?.message}
              />
            </Stack>
            <TextField
              label="Email"
              type="email"
              fullWidth
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            disabled={mutation.isPending}
            sx={{
              color: colors.neutral.body,
              borderColor: colors.neutral.borderDark,
              borderWidth: 2,
              '&:hover': { borderWidth: 2, borderColor: colors.neutral.borderStrong },
            }}
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? 'Creating...' : 'Create user'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
