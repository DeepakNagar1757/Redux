const initialState = {
    products:[]
}

const productReducer = (state=initialState,action) =>{
    if(action.type === "ADD_TO_CART"){
        console.log("Add to card is called using action");
        return state
    }else{
        return state
    }
}

export default productReducer;