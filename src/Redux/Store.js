import { createStore } from 'redux'
import rootReducer from '../Redux/Reducers/RootReducers'

// createStore - creates the Redux store
// Store = Single source of truth for all app state

const store = createStore(
    rootReducer,
    // Enable Redux DevTools (IMPORTANT for debugging!)
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;