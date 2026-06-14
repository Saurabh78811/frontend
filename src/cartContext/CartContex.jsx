import React, { createContext, useCallback, useContext, useEffect, useReducer,} from 'react';

const CartContext = createContext();

// REDUCER HANDLING CART ACTION LIKE ADD,REMOVE UPDATE QUANTITY AND ITEM
const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const {item, quantity } = action.payload;
            const existingItem = state.find(i => i.id === item.id);
            if(existingItem){
                return state.map(i => i.id === item.id ? { ...i, quantity } : i )
            }
            return [...state, {...item, quantity }]
        }
        case 'REMOVE_ITEM': {
            return state.filter(i => i.id !== action.payload.itemId)
        }
        case 'UPDATE_QUANTITY':{
            const { itemId, newQuantity } = action.payload;
            return state.map(i => i.id === itemId ? {...i, quantity: Math.max(1,newQuantity)}: i )
        }
        default: return state;
    }
}

//INITAILISE CART FROM LOCALSTORAGE
const initializer = () => {
    if(typeof window !== 'undefined'){
        const localCart = localStorage.getItem('cart')
        return localCart ? JSON.parse(localCart) : []
    }
    return []
}

export const CartProvider = ({ children }) => {
    const [cartItem,dispath] = useReducer(cartReducer, [], initializer)
    // PERSIST CART STATE TO LOCALSTORAGE
    useEffect(() => {
      localStorage.setItem('cart', JSON.stringify(cartItem))
    }, [cartItem]);

    //CALCULATE TOTAL COST AND TOTAL ITEM COUNT
    const cartTotal = cartItem.reduce((total, item) => total + item.price * item.quantity,0)
    const totalItemsCount = cartItem.reduce((sum,item) => sum + item.quantity , 0)

    //FORMAT TOTAL ITEMS IN POWER FORM
    const formatTotalItems = (num) => {
        if(num >= 1000 ){
            return (num / 1000).toFixed(1) + 'k'
        }
        return num;
    }

    // DISPATCH WRAPPED WITH useCallBack FOR PERFORMANCE
    const addToCart = useCallback((item, quantity) => {
        dispath({ type: 'ADD_ITEM', payload: { item, quantity }})
    },[])

    const removeFromCart = useCallback((itemId) => {
        dispath({ type: 'REMOVE_ITEM', payload: { itemId}})
    },[])

    const updateQuantity = useCallback((itemId, newQuantity) => {
        dispath({ type: 'UPDATE_QUANTITY' , payload: {itemId, newQuantity}})
    },[])
    

    return (
        <CartContext.Provider value={{
            cartItem,
            addToCart,
            removeFromCart,
            updateQuantity,
            cartTotal,
            totalItems : formatTotalItems(totalItemsCount)
        }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext);