import {DECREMENT, INCREMENT, INCREMENT_BY_AMOUNT, RESET} from '../Constants/ActionTypes.js'

// Action Creator = Function that returns an action object
// WHY? Reusable, testable, cleaner code

// Simple action (no payload)
export const increment = () => {
    return {
        type: INCREMENT
    }
}

export const decrement = () => {
    return {
        type: DECREMENT 
    }
}

export const incrementByAmount = (amount) => {
    return{
        type: INCREMENT_BY_AMOUNT,
        payload: amount
    }
}

export const reset = () => {
    return{
        type: RESET
    }
}