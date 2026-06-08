import {
  Box,
  Button,
  Stack,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import type { Address, AddressPayload } from '../../api/types';

interface AddressFormProps {
  initialValues?: Partial<Address>;
  onSubmit: (payload: AddressPayload) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

const emptyValues: AddressPayload = {
  label: '',
  streetLine1: '',
  streetLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
};

export function AddressForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel = 'Save address',
}: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressPayload>({
    defaultValues: {
      ...emptyValues,
      ...initialValues,
      streetLine2: initialValues?.streetLine2 ?? '',
    },
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="Label"
            placeholder="Home, Work, Billing"
            fullWidth
            {...register('label', { required: 'Label is required' })}
            error={Boolean(errors.label)}
            helperText={errors.label?.message}
          />
          <TextField
            label="Country"
            fullWidth
            {...register('country', { required: 'Country is required' })}
            error={Boolean(errors.country)}
            helperText={errors.country?.message}
          />
        </Stack>
        <TextField
          label="Street line 1"
          fullWidth
          {...register('streetLine1', { required: 'Street is required' })}
          error={Boolean(errors.streetLine1)}
          helperText={errors.streetLine1?.message}
        />
        <TextField
          label="Street line 2"
          fullWidth
          {...register('streetLine2')}
        />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="City"
            fullWidth
            {...register('city', { required: 'City is required' })}
            error={Boolean(errors.city)}
            helperText={errors.city?.message}
          />
          <TextField
            label="State"
            fullWidth
            {...register('state', { required: 'State is required' })}
            error={Boolean(errors.state)}
            helperText={errors.state?.message}
          />
          <TextField
            label="Postal code"
            fullWidth
            {...register('postalCode', { required: 'Postal code is required' })}
            error={Boolean(errors.postalCode)}
            helperText={errors.postalCode?.message}
          />
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : submitLabel}
          </Button>
          <Button type="button" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
