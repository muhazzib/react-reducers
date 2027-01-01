const productReducer = (state, action) => {
  switch (action.type) {
    case "lowest-price":
      return {
        ...state,
        products: state.products.sort((a, b) => a.price - b.price),
      };
    case "highest-rating":
        return {
        ...state,
        products: state.products.sort((a, b) => b.rating - a.rating),
      };
    default: 
    return state
  }
};

export default productReducer;
