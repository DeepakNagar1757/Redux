import {DECREMENT, INCREMENT, INCREMENT_BY_AMOUNT, RESET} from '../Constants/ActionTypes.js'
// Initial state - what your data looks like at start
const initialState = {
    count : 0,
    lastAction : null
}

// reducer = Pure function that takes states + action, returns NEW state
// RULES:
// 1.Never Mutate State Directly.
// 2.Always Return New State Object.
// 3.Handle Unknown Actions By Returning Current State

const counterReducer = (state = initialState, action) => {
    if(action.type === 'INCREMENT'){
        return{
            ...state,
            count : state.count + 1,
            lastAction : action.type
        }        
    }else if(action.type === 'DECREMENT'){
        return{
            ...state,
            count : state.count - 1,
            lastAction : action.type
        }
    }else if(action.type === 'INCREMENT_BY_AMOUNT'){
        return{
            ...state,
            count : state.count + action.payload,
            lastAction : action.type
        }
    }else if(action.type === 'RESET'){
        return{
            ...state,
            count : 0,
            lastAction : action.type
        }
    }else{
        return state
    }
}

export default counterReducer;