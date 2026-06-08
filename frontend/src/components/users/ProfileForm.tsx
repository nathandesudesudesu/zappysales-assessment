import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { updateUser } from '../../api/users';
import type { User, UserUpdatePayload } from '../../api/types';
import { useSnackbar } from '../../hooks/useSnackbar';

interface ProfileFormProps {
  user: User;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const queryClient = useQueryClient();
  const { showMessage } = useSnackbar();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UserUpdatePayload>({
    defaultValues: {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    },
  });

  useEffect(() => {
    reset({
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });
  }, [user, reset]);

  const mutation = useMutation({
    mutationFn: (payload: UserUpdatePayload) => updateUser(user.id, payload),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['user', user.id], updatedUser);
      queryClient.invalidateQueries({ queryKey: ['users'] });
      showMessage('Profile updated successfully');
      reset({
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
      });
    },
    onError: (error: Error) => {
      showMessage(error.message || 'Failed to update profile', 'error');
    },
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Profile
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Update the user&apos;s core account details.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit((data) => mutation.mutate(data))}
        >
          <Stack spacing={2}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <TextField
                label="First name"
                fullWidth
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
            <Box>
              <Button
                type="submit"
                variant="contained"
                disabled={!isDirty || mutation.isPending}
              >
                {mutation.isPending ? 'Saving...' : 'Save profile'}
              </Button>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}
