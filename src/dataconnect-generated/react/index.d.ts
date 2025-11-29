import { AddBookToWishlistData, AddBookToWishlistVariables, GetPublicWishlistsData, UpdateReadingProgressData, UpdateReadingProgressVariables, GetUserBooksData, GetUserBooksVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useAddBookToWishlist(options?: useDataConnectMutationOptions<AddBookToWishlistData, FirebaseError, AddBookToWishlistVariables>): UseDataConnectMutationResult<AddBookToWishlistData, AddBookToWishlistVariables>;
export function useAddBookToWishlist(dc: DataConnect, options?: useDataConnectMutationOptions<AddBookToWishlistData, FirebaseError, AddBookToWishlistVariables>): UseDataConnectMutationResult<AddBookToWishlistData, AddBookToWishlistVariables>;

export function useGetPublicWishlists(options?: useDataConnectQueryOptions<GetPublicWishlistsData>): UseDataConnectQueryResult<GetPublicWishlistsData, undefined>;
export function useGetPublicWishlists(dc: DataConnect, options?: useDataConnectQueryOptions<GetPublicWishlistsData>): UseDataConnectQueryResult<GetPublicWishlistsData, undefined>;

export function useUpdateReadingProgress(options?: useDataConnectMutationOptions<UpdateReadingProgressData, FirebaseError, UpdateReadingProgressVariables>): UseDataConnectMutationResult<UpdateReadingProgressData, UpdateReadingProgressVariables>;
export function useUpdateReadingProgress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateReadingProgressData, FirebaseError, UpdateReadingProgressVariables>): UseDataConnectMutationResult<UpdateReadingProgressData, UpdateReadingProgressVariables>;

export function useGetUserBooks(vars: GetUserBooksVariables, options?: useDataConnectQueryOptions<GetUserBooksData>): UseDataConnectQueryResult<GetUserBooksData, GetUserBooksVariables>;
export function useGetUserBooks(dc: DataConnect, vars: GetUserBooksVariables, options?: useDataConnectQueryOptions<GetUserBooksData>): UseDataConnectQueryResult<GetUserBooksData, GetUserBooksVariables>;
