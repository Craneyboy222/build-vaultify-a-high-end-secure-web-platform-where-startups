import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input, Select, ErrorMessage } from '../UI';
import { OrderInputs } from '../../types';

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderInputs>();

  const onSubmit: SubmitHandler<OrderInputs> = async (data) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        console.error('Failed to place order');
      }
    } catch (error) {
      console.error('Order placement failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        type="text"
        id="product"
        label="Product"
        {...register('product', { required: 'Product is required' })}
        error={errors.product?.message}
        aria-invalid={errors.product ? 'true' : 'false'}
      />
      <Select
        id="quantity"
        label="Quantity"
        {...register('quantity', { required: 'Quantity is required' })}
        options={[1, 2, 3, 4, 5].map(n => ({ value: n, label: n.toString() }))}
        error={errors.quantity?.message}
        aria-invalid={errors.quantity ? 'true' : 'false'}
      />
      <Input
        type="text"
        id="address"
        label="Shipping Address"
        {...register('address', { required: 'Address is required' })}
        error={errors.address?.message}
        aria-invalid={errors.address ? 'true' : 'false'}
      />
      <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
        Place Order
      </Button>
      {errors.root && <ErrorMessage message={errors.root.message} />}
    </form>
  );
};

export default OrderForm;