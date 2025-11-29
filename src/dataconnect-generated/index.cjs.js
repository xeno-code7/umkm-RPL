const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'umkm-rpl-main',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const addBookToWishlistRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddBookToWishlist', inputVars);
}
addBookToWishlistRef.operationName = 'AddBookToWishlist';
exports.addBookToWishlistRef = addBookToWishlistRef;

exports.addBookToWishlist = function addBookToWishlist(dcOrVars, vars) {
  return executeMutation(addBookToWishlistRef(dcOrVars, vars));
};

const getPublicWishlistsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPublicWishlists');
}
getPublicWishlistsRef.operationName = 'GetPublicWishlists';
exports.getPublicWishlistsRef = getPublicWishlistsRef;

exports.getPublicWishlists = function getPublicWishlists(dc) {
  return executeQuery(getPublicWishlistsRef(dc));
};

const updateReadingProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateReadingProgress', inputVars);
}
updateReadingProgressRef.operationName = 'UpdateReadingProgress';
exports.updateReadingProgressRef = updateReadingProgressRef;

exports.updateReadingProgress = function updateReadingProgress(dcOrVars, vars) {
  return executeMutation(updateReadingProgressRef(dcOrVars, vars));
};

const getUserBooksRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetUserBooks', inputVars);
}
getUserBooksRef.operationName = 'GetUserBooks';
exports.getUserBooksRef = getUserBooksRef;

exports.getUserBooks = function getUserBooks(dcOrVars, vars) {
  return executeQuery(getUserBooksRef(dcOrVars, vars));
};
