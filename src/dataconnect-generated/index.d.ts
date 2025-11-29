import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddBookToWishlistData {
  wishlistItem_insert: WishlistItem_Key;
}

export interface AddBookToWishlistVariables {
  bookId: UUIDString;
  wishlistId: UUIDString;
}

export interface Book_Key {
  id: UUIDString;
  __typename?: 'Book_Key';
}

export interface GetPublicWishlistsData {
  wishlists: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    user: {
      id: UUIDString;
      displayName: string;
      photoUrl?: string | null;
    } & User_Key;
      wishlistItems_on_wishlist: ({
        book: {
          id: UUIDString;
          title: string;
          author: string;
          genre?: string | null;
        } & Book_Key;
          priority?: number | null;
      })[];
  } & Wishlist_Key)[];
}

export interface GetUserBooksData {
  userBooks: ({
    id: UUIDString;
    book: {
      id: UUIDString;
      title: string;
      author: string;
      genre?: string | null;
      pageCount?: number | null;
    } & Book_Key;
      currentPage?: number | null;
      status: string;
  } & UserBook_Key)[];
}

export interface GetUserBooksVariables {
  userId: UUIDString;
}

export interface ReadingLog_Key {
  id: UUIDString;
  __typename?: 'ReadingLog_Key';
}

export interface UpdateReadingProgressData {
  userBook_update?: UserBook_Key | null;
}

export interface UpdateReadingProgressVariables {
  userBookId: UUIDString;
  currentPage: number;
}

export interface UserBook_Key {
  id: UUIDString;
  __typename?: 'UserBook_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WishlistItem_Key {
  id: UUIDString;
  __typename?: 'WishlistItem_Key';
}

export interface Wishlist_Key {
  id: UUIDString;
  __typename?: 'Wishlist_Key';
}

interface AddBookToWishlistRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddBookToWishlistVariables): MutationRef<AddBookToWishlistData, AddBookToWishlistVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddBookToWishlistVariables): MutationRef<AddBookToWishlistData, AddBookToWishlistVariables>;
  operationName: string;
}
export const addBookToWishlistRef: AddBookToWishlistRef;

export function addBookToWishlist(vars: AddBookToWishlistVariables): MutationPromise<AddBookToWishlistData, AddBookToWishlistVariables>;
export function addBookToWishlist(dc: DataConnect, vars: AddBookToWishlistVariables): MutationPromise<AddBookToWishlistData, AddBookToWishlistVariables>;

interface GetPublicWishlistsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPublicWishlistsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetPublicWishlistsData, undefined>;
  operationName: string;
}
export const getPublicWishlistsRef: GetPublicWishlistsRef;

export function getPublicWishlists(): QueryPromise<GetPublicWishlistsData, undefined>;
export function getPublicWishlists(dc: DataConnect): QueryPromise<GetPublicWishlistsData, undefined>;

interface UpdateReadingProgressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReadingProgressVariables): MutationRef<UpdateReadingProgressData, UpdateReadingProgressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateReadingProgressVariables): MutationRef<UpdateReadingProgressData, UpdateReadingProgressVariables>;
  operationName: string;
}
export const updateReadingProgressRef: UpdateReadingProgressRef;

export function updateReadingProgress(vars: UpdateReadingProgressVariables): MutationPromise<UpdateReadingProgressData, UpdateReadingProgressVariables>;
export function updateReadingProgress(dc: DataConnect, vars: UpdateReadingProgressVariables): MutationPromise<UpdateReadingProgressData, UpdateReadingProgressVariables>;

interface GetUserBooksRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserBooksVariables): QueryRef<GetUserBooksData, GetUserBooksVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserBooksVariables): QueryRef<GetUserBooksData, GetUserBooksVariables>;
  operationName: string;
}
export const getUserBooksRef: GetUserBooksRef;

export function getUserBooks(vars: GetUserBooksVariables): QueryPromise<GetUserBooksData, GetUserBooksVariables>;
export function getUserBooks(dc: DataConnect, vars: GetUserBooksVariables): QueryPromise<GetUserBooksData, GetUserBooksVariables>;

