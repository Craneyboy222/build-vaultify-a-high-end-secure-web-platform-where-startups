import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useForm, SubmitHandler } from 'react-hook-form';
import { signIn } from 'next-auth/react';
import { Button, Input, ErrorMessage } from '../UI';
import { LoginInputs } from '../../types';

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInputs>();
  const router = useRouter();

  const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: data.email,
        password: data.password
      });
      if (result?.error) {
        console.error(result.error);
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        Login
      </Button>
      {errors.root && <ErrorMessage message={errors.root.message} />}
    </form>
  );
};

export default LoginForm;