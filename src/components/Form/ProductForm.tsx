import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input, TextArea, ErrorMessage } from '../UI';
import { ProductInputs } from '../../types';

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductInputs>();

  const onSubmit: SubmitHandler<ProductInputs> = async (data) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        console.error('Failed to create product');
      }
    } catch (error) {
      console.error('Product creation failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        type="text"
        id="name"
        label="Product Name"
        {...register('name', { required: 'Product name is required' })}
        error={errors.name?.message}
        aria-invalid={errors.name ? 'true' : 'false'}
      />
      <TextArea
        id="description"
        label="Description"
        {...register('description', { required: 'Description is required' })}
        error={errors.description?.message}
        aria-invalid={errors.description ? 'true' : 'false'}
      />
      <Input
        type="number"
        id="price"
        label="Price"
        {...register('price', { required: 'Price is required' })}
        error={errors.price?.message}
        aria-invalid={errors.price ? 'true' : 'false'}
      />
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Create Product
      </Button>
      {errors.root && <ErrorMessage message={errors.root.message} />}
    </form>
  );
};

export default ProductForm;