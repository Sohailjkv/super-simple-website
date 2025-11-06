function Cart(localStoragekey){
  const cart ={
    cartItems: undefined,
  
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStoragekey));
      if (!this.cartItems){
        this.cartItems = [{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        },{
          
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }]; 
      }
    },
  
    saveToStorage() {
      localStorage.setItem(localStoragekey,JSON.stringify(this.cartItems));
    },
  
    addToCart(productId){
      let matchingItem;
        this.cartItems.forEach((item) => {
          // checks if an item is already in cart
          if(productId === item.productId){
            matchingItem = item;
          }
        });
    
        // if found increase the count by one 
        if(matchingItem){
          matchingItem.quantity += 1;
        }
        //add the product to cart
        else{
          this.cartItems.push({
            productId: productId,
            quantity: 1
          });
        }
      
      this.saveToStorage();
    },
  
    removeFromCart (productId) {
      const newCart = [];
    
      this.cartitems.forEach( (cartItem) => {
        if(cartItem.productId !== productId){
          newCart.push(cartItem);
        }
      });
    
      this.cartItems = newCart;
      
      this.saveToStorage();
    },
  
    updateDeliveryOption(productId,deliveryOptionId){
  
      let matchingProduct;
      if(!('1','2','3').includes(deliveryOptionId)){
        return
      }
    
      this.cartItems.forEach((cartItem) => {
        if(productId===cartItem.productId){
          matchingProduct = cartItem;
        }
    
      });
      if(matchingProduct){
      matchingProduct.deliveryOptionId = deliveryOptionId;
      }else return;
    
      this.saveToStorage();
    }
  
  };
  return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');
const incognitoCart = Cart('cart-incognito');

cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart);
console.log(businessCart);