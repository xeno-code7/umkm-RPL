# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetPublicWishlists*](#getpublicwishlists)
  - [*GetUserBooks*](#getuserbooks)
- [**Mutations**](#mutations)
  - [*AddBookToWishlist*](#addbooktowishlist)
  - [*UpdateReadingProgress*](#updatereadingprogress)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetPublicWishlists
You can execute the `GetPublicWishlists` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPublicWishlists(): QueryPromise<GetPublicWishlistsData, undefined>;

interface GetPublicWishlistsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPublicWishlistsData, undefined>;
}
export const getPublicWishlistsRef: GetPublicWishlistsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPublicWishlists(dc: DataConnect): QueryPromise<GetPublicWishlistsData, undefined>;

interface GetPublicWishlistsRef {
  ...
  (dc: DataConnect): QueryRef<GetPublicWishlistsData, undefined>;
}
export const getPublicWishlistsRef: GetPublicWishlistsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPublicWishlistsRef:
```typescript
const name = getPublicWishlistsRef.operationName;
console.log(name);
```

### Variables
The `GetPublicWishlists` query has no variables.
### Return Type
Recall that executing the `GetPublicWishlists` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPublicWishlistsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetPublicWishlists`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPublicWishlists } from '@dataconnect/generated';


// Call the `getPublicWishlists()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPublicWishlists();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPublicWishlists(dataConnect);

console.log(data.wishlists);

// Or, you can use the `Promise` API.
getPublicWishlists().then((response) => {
  const data = response.data;
  console.log(data.wishlists);
});
```

### Using `GetPublicWishlists`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPublicWishlistsRef } from '@dataconnect/generated';


// Call the `getPublicWishlistsRef()` function to get a reference to the query.
const ref = getPublicWishlistsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPublicWishlistsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.wishlists);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.wishlists);
});
```

## GetUserBooks
You can execute the `GetUserBooks` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserBooks(vars: GetUserBooksVariables): QueryPromise<GetUserBooksData, GetUserBooksVariables>;

interface GetUserBooksRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserBooksVariables): QueryRef<GetUserBooksData, GetUserBooksVariables>;
}
export const getUserBooksRef: GetUserBooksRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserBooks(dc: DataConnect, vars: GetUserBooksVariables): QueryPromise<GetUserBooksData, GetUserBooksVariables>;

interface GetUserBooksRef {
  ...
  (dc: DataConnect, vars: GetUserBooksVariables): QueryRef<GetUserBooksData, GetUserBooksVariables>;
}
export const getUserBooksRef: GetUserBooksRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserBooksRef:
```typescript
const name = getUserBooksRef.operationName;
console.log(name);
```

### Variables
The `GetUserBooks` query requires an argument of type `GetUserBooksVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserBooksVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `GetUserBooks` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserBooksData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetUserBooks`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserBooks, GetUserBooksVariables } from '@dataconnect/generated';

// The `GetUserBooks` query requires an argument of type `GetUserBooksVariables`:
const getUserBooksVars: GetUserBooksVariables = {
  userId: ..., 
};

// Call the `getUserBooks()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserBooks(getUserBooksVars);
// Variables can be defined inline as well.
const { data } = await getUserBooks({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserBooks(dataConnect, getUserBooksVars);

console.log(data.userBooks);

// Or, you can use the `Promise` API.
getUserBooks(getUserBooksVars).then((response) => {
  const data = response.data;
  console.log(data.userBooks);
});
```

### Using `GetUserBooks`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserBooksRef, GetUserBooksVariables } from '@dataconnect/generated';

// The `GetUserBooks` query requires an argument of type `GetUserBooksVariables`:
const getUserBooksVars: GetUserBooksVariables = {
  userId: ..., 
};

// Call the `getUserBooksRef()` function to get a reference to the query.
const ref = getUserBooksRef(getUserBooksVars);
// Variables can be defined inline as well.
const ref = getUserBooksRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserBooksRef(dataConnect, getUserBooksVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.userBooks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.userBooks);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## AddBookToWishlist
You can execute the `AddBookToWishlist` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addBookToWishlist(vars: AddBookToWishlistVariables): MutationPromise<AddBookToWishlistData, AddBookToWishlistVariables>;

interface AddBookToWishlistRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddBookToWishlistVariables): MutationRef<AddBookToWishlistData, AddBookToWishlistVariables>;
}
export const addBookToWishlistRef: AddBookToWishlistRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addBookToWishlist(dc: DataConnect, vars: AddBookToWishlistVariables): MutationPromise<AddBookToWishlistData, AddBookToWishlistVariables>;

interface AddBookToWishlistRef {
  ...
  (dc: DataConnect, vars: AddBookToWishlistVariables): MutationRef<AddBookToWishlistData, AddBookToWishlistVariables>;
}
export const addBookToWishlistRef: AddBookToWishlistRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addBookToWishlistRef:
```typescript
const name = addBookToWishlistRef.operationName;
console.log(name);
```

### Variables
The `AddBookToWishlist` mutation requires an argument of type `AddBookToWishlistVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddBookToWishlistVariables {
  bookId: UUIDString;
  wishlistId: UUIDString;
}
```
### Return Type
Recall that executing the `AddBookToWishlist` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddBookToWishlistData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddBookToWishlistData {
  wishlistItem_insert: WishlistItem_Key;
}
```
### Using `AddBookToWishlist`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addBookToWishlist, AddBookToWishlistVariables } from '@dataconnect/generated';

// The `AddBookToWishlist` mutation requires an argument of type `AddBookToWishlistVariables`:
const addBookToWishlistVars: AddBookToWishlistVariables = {
  bookId: ..., 
  wishlistId: ..., 
};

// Call the `addBookToWishlist()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addBookToWishlist(addBookToWishlistVars);
// Variables can be defined inline as well.
const { data } = await addBookToWishlist({ bookId: ..., wishlistId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addBookToWishlist(dataConnect, addBookToWishlistVars);

console.log(data.wishlistItem_insert);

// Or, you can use the `Promise` API.
addBookToWishlist(addBookToWishlistVars).then((response) => {
  const data = response.data;
  console.log(data.wishlistItem_insert);
});
```

### Using `AddBookToWishlist`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addBookToWishlistRef, AddBookToWishlistVariables } from '@dataconnect/generated';

// The `AddBookToWishlist` mutation requires an argument of type `AddBookToWishlistVariables`:
const addBookToWishlistVars: AddBookToWishlistVariables = {
  bookId: ..., 
  wishlistId: ..., 
};

// Call the `addBookToWishlistRef()` function to get a reference to the mutation.
const ref = addBookToWishlistRef(addBookToWishlistVars);
// Variables can be defined inline as well.
const ref = addBookToWishlistRef({ bookId: ..., wishlistId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addBookToWishlistRef(dataConnect, addBookToWishlistVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.wishlistItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.wishlistItem_insert);
});
```

## UpdateReadingProgress
You can execute the `UpdateReadingProgress` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateReadingProgress(vars: UpdateReadingProgressVariables): MutationPromise<UpdateReadingProgressData, UpdateReadingProgressVariables>;

interface UpdateReadingProgressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateReadingProgressVariables): MutationRef<UpdateReadingProgressData, UpdateReadingProgressVariables>;
}
export const updateReadingProgressRef: UpdateReadingProgressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateReadingProgress(dc: DataConnect, vars: UpdateReadingProgressVariables): MutationPromise<UpdateReadingProgressData, UpdateReadingProgressVariables>;

interface UpdateReadingProgressRef {
  ...
  (dc: DataConnect, vars: UpdateReadingProgressVariables): MutationRef<UpdateReadingProgressData, UpdateReadingProgressVariables>;
}
export const updateReadingProgressRef: UpdateReadingProgressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateReadingProgressRef:
```typescript
const name = updateReadingProgressRef.operationName;
console.log(name);
```

### Variables
The `UpdateReadingProgress` mutation requires an argument of type `UpdateReadingProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateReadingProgressVariables {
  userBookId: UUIDString;
  currentPage: number;
}
```
### Return Type
Recall that executing the `UpdateReadingProgress` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateReadingProgressData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateReadingProgressData {
  userBook_update?: UserBook_Key | null;
}
```
### Using `UpdateReadingProgress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateReadingProgress, UpdateReadingProgressVariables } from '@dataconnect/generated';

// The `UpdateReadingProgress` mutation requires an argument of type `UpdateReadingProgressVariables`:
const updateReadingProgressVars: UpdateReadingProgressVariables = {
  userBookId: ..., 
  currentPage: ..., 
};

// Call the `updateReadingProgress()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateReadingProgress(updateReadingProgressVars);
// Variables can be defined inline as well.
const { data } = await updateReadingProgress({ userBookId: ..., currentPage: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateReadingProgress(dataConnect, updateReadingProgressVars);

console.log(data.userBook_update);

// Or, you can use the `Promise` API.
updateReadingProgress(updateReadingProgressVars).then((response) => {
  const data = response.data;
  console.log(data.userBook_update);
});
```

### Using `UpdateReadingProgress`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateReadingProgressRef, UpdateReadingProgressVariables } from '@dataconnect/generated';

// The `UpdateReadingProgress` mutation requires an argument of type `UpdateReadingProgressVariables`:
const updateReadingProgressVars: UpdateReadingProgressVariables = {
  userBookId: ..., 
  currentPage: ..., 
};

// Call the `updateReadingProgressRef()` function to get a reference to the mutation.
const ref = updateReadingProgressRef(updateReadingProgressVars);
// Variables can be defined inline as well.
const ref = updateReadingProgressRef({ userBookId: ..., currentPage: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateReadingProgressRef(dataConnect, updateReadingProgressVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.userBook_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.userBook_update);
});
```

