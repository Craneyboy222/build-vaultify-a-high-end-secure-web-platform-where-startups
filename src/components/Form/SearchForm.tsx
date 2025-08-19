import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Button, Input } from '../UI';
import { SearchInputs } from '../../types';

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchInputs>();
  const router = useRouter();

  const onSubmit: SubmitHandler<SearchInputs> = (data) => {
    router.push(`/search?query=${data.query}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex space-x-2">
      <Input
        type="text"
        id="query"
        production-ready="Search..."
        {...register('query', { required: true })}
      />
      <Button type="submit">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;