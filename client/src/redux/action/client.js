import * as API from '../../api';

// GET CLIENTS
export const getClients = () => async (dispatch) => {
  try {
    dispatch({ type: "GET_CLIENTS_START" });
    const { data } = await API.fetchClients();
    dispatch({
      type: "GET_CLIENTS_SUCCESS",
      payload: data.result || [] // <-- change from data.clients
    });
  } catch (error) {
    dispatch({
      type: "GET_CLIENTS_FAILURE",
      payload: error.response?.data?.message || error.message
    });
  }
};


// ADD CLIENT
export const addClient = (clientData) => async (dispatch) => {
  try {
    dispatch({ type: "ADD_CLIENT_START" });
    const { data } = await API.createClient(clientData);
    dispatch({ type: "ADD_CLIENT_SUCCESS", payload: data.client });
    return { success: true, message: data.message };
  } catch (error) {
    dispatch({ type: "ADD_CLIENT_FAILURE", payload: error.response?.data?.message || error.message });
    return { success: false, message: error.response?.data?.message || error.message };
  }
};

// UPDATE CLIENT
export const updateClient = (id, clientData) => async (dispatch) => {
  try {
    dispatch({ type: "UPDATE_CLIENT_START" });
    const { data } = await API.updateClient(id, clientData);
    dispatch({ type: "UPDATE_CLIENT_SUCCESS", payload: data.client });
    return { success: true, message: data.message };
  } catch (error) {
    dispatch({ type: "UPDATE_CLIENT_FAILURE", payload: error.response?.data?.message || error.message });
    return { success: false, message: error.response?.data?.message || error.message };
  }
};
