import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'umkm-rpl-main',
  location: 'us-east4'
};

export const addBookToWishlistRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddBookToWishlist', inputVars);
}
addBookToWishlistRef.operationName = 'AddBookToWishlist';

export function addBookToWishlist(dcOrVars, vars) {
  return executeMutation(addBookToWishlistRef(dcOrVars, vars));
}

export const getPublicWishlistsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPublicWishlists');
}
getPublicWishlistsRef.operationName = 'GetPublicWishlists';

export function getPublicWishlists(dc) {
  return executeQuery(getPublicWishlistsRef(dc));
}

export const updateReadingProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateReadingProgress', inputVars);
}
updateReadingProgressRef.operationName = 'UpdateReadingProgress';

export function updateReadingProgress(dcOrVars, vars) {
  return executeMutation(updateReadingProgressRef(dcOrVars, vars));
}

export const getUserBooksRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetUserBooks', inputVars);
}
getUserBooksRef.operationName = 'GetUserBooks';

export function getUserBooks(dcOrVars, vars) {
  return executeQuery(getUserBooksRef(dcOrVars, vars));
}

