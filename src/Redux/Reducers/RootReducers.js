import { combineReducers } from 'redux'
import CounterReducer from './CounterReducer'
import counterReducer from './CounterReducer'

// CombineReducer - combine multipel reducers into one
// WHY? As app grows, you'll have many reducers
// Each reducer handles its own slice of state

const rootReducer = combineReducers({
    counter : counterReducer
})

export default rootReducer;