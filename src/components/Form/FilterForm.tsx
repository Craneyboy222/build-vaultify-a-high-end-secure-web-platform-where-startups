import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Select } from '../UI';
import { FilterInputs } from '../../types';

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterInputs>();

  const onSubmit: SubmitHandler<FilterInputs> = (data) => {
    console.log('Filter applied:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Select
        id="category"
        label="Category"
        {...register('category')}
        options={['All', 'Category 1', 'Category 2'].map(c => ({ value: c, label: c }))}
      />
      <Select
        id="status"
        label="Status"
        {...register('status')}
        options={['All', 'Active', 'Inactive'].map(s => ({ value: s, label: s }))}
      />
      <Button type="submit">
        Apply Filters
      </Button>
    </form>
  );
};

export default FilterForm;