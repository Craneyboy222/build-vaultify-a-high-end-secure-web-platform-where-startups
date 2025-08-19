import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input, ErrorMessage } from '../UI';
import { ProfileInputs } from '../../types';

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileInputs>();

  const onSubmit: SubmitHandler<ProfileInputs> = async (data) => {
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        console.error('Failed to update profile');
      }
    } catch (error) {
      console.error('Profile update failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        type="text"
        id="name"
        label="Name"
        {...register('name', { required: 'Name is required' })}
        error={errors.name?.message}
        aria-invalid={errors.name ? 'true' : 'false'}
      />
      <Input
        type="email"
        id="email"
        label="Email"
        {...register('email', { required: 'Email is required' })}
        error={errors.email?.message}
        aria-invalid={errors.email ? 'true' : 'false'}
      />
      <Input
        type="text"
        id="phone"
        label="Phone"
        {...register('phone')}
        error={errors.phone?.message}
        aria-invalid={errors.phone ? 'true' : 'false'}
      />
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Update Profile
      </Button>
      {errors.root && <ErrorMessage message={errors.root.message} />}
    </form>
  );
};

export default ProfileForm;