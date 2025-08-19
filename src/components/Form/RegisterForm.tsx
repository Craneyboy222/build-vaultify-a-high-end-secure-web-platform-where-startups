import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Button, Input, ErrorMessage } from '../UI';
import { RegisterInputs } from '../../types';

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInputs>();
  const router = useRouter();

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        router.push('/login');
      } else {
        console.error('Failed to register');
      }
    } catch (error) {
      console.error('Registration failed', error);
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
        type="password"
        id="password"
        label="Password"
        {...register('password', { required: 'Password is required' })}
        error={errors.password?.message}
        aria-invalid={errors.password ? 'true' : 'false'}
      />
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Register
      </Button>
      {errors.root && <ErrorMessage message={errors.root.message} />}
    </form>
  );
};

export default RegisterForm;