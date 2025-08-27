import { apiSlice } from '@/app/api';

export const apiSliceWithProducts = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => ({
        url: '/products',
        method: 'GET',
      }),
      providesTags: ['Product'],
    }),

    addProduct: builder.mutation({
      query: (product) => ({
        url: 'products/add',
        method: 'POST',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    editProduct: builder.mutation({
      query: (product) => ({
        url: `/products/edit`,
        method: 'PUT',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    deleteProduct: builder.mutation({
      query: (productId) => ({
        url: `/products/delete/${productId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const { useAddProductMutation, useGetProductsQuery, useEditProductMutation, useDeleteProductMutation } =
  apiSliceWithProducts;
