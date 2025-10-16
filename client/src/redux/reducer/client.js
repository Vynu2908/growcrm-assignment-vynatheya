const initialState = {
  clients: [],
  isFetching: false,
  error: null
};

const clientReducer = (state = initialState, action) => {
  switch (action.type) {
    case "GET_CLIENTS_START":
    case "ADD_CLIENT_START":
    case "UPDATE_CLIENT_START":
      return { ...state, isFetching: true, error: null };

    case "GET_CLIENTS_SUCCESS":
      return { ...state, clients: action.payload, isFetching: false };

    case "ADD_CLIENT_SUCCESS":
      return { ...state, clients: [action.payload, ...state.clients], isFetching: false };

    case "UPDATE_CLIENT_SUCCESS":
      return {
        ...state,
        clients: state.clients.map(c => c._id === action.payload._id ? action.payload : c),
        isFetching: false
      };

    case "GET_CLIENTS_FAILURE":
    case "ADD_CLIENT_FAILURE":
    case "UPDATE_CLIENT_FAILURE":
      return { ...state, error: action.payload, isFetching: false };

    default:
      return state;
  }
};

export default clientReducer;
