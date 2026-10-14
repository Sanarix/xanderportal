import { apiSlice } from '@/app/api';
import { IProduct } from '@/types';

interface EditedProduct {
  productId: number;
  productName: string | undefined;
  productPrice: number | undefined;
}

interface NewProduct {
  productName: string;
  productPrice: string;
}

export const apiSliceWithProducts = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getProducts: builder.query<IProduct[], null>({
      query: () => ({
        url: '/products',
        method: 'GET',
      }),
      providesTags: ['Product'],
    }),

    addProduct: builder.mutation<unknown, NewProduct>({
      query: (product) => ({
        url: 'products/add',
        method: 'POST',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    editProduct: builder.mutation<unknown, EditedProduct>({
      query: (product) => ({
        url: `/products/edit`,
        method: 'PUT',
        body: product,
      }),
      invalidatesTags: ['Product'],
    }),

    deleteProduct: builder.mutation<unknown, number>({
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
