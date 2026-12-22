// Posts reducer — manages posts array + pagination metadata in global state
const postsReducer = (state = { posts: [], currentPage: 1, numberOfPages: 1 }, action) => {
  switch (action.type) {
    case "FETCH_ALL":
      // Server returns { data, currentPage, numberOfPages }
      return {
        ...state,
        posts: action.payload.data,
        currentPage: action.payload.currentPage,
        numberOfPages: action.payload.numberOfPages,
      };

    case "CREATE":
      return { ...state, posts: [...state.posts, action.payload] };

    case "UPDATE":
    case "LIKE":
      return {
        ...state,
        posts: state.posts.map((post) =>
          post._id === action.payload._id ? action.payload : post
        ),
      };

    case "DELETE":
      return {
        ...state,
        posts: state.posts.filter((post) => post._id !== action.payload),
      };

    default:
      return state;
  }
};

export default postsReducer;
