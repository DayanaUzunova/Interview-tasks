interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

class ShoppingCart {
  private items: CartItem[] = [];

  addItem(name: string, price: number, quantity: number): void {
    if (price <= 0 || quantity <= 0) {
      return;
    }

    this.items.push({ name, price, quantity });
  }

  removeItem(index: number): void {
    if (index < 0 || index >= this.items.length) {
      return;
    }

    this.items.splice(index, 1);
  }

  calculateTotal(): number {

    return this.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    
  }

  displayItems(): void {

    console.log("Shopping Cart:");

    this.items.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.name} - $${item.price} (${item.quantity})`
      );
    });
  }

  checkout(): void {

    const total = this.calculateTotal();

    console.log(`Total: $${total}`);
    console.log("Processing payment...");
    console.log("Payment processed successfully. Thank you for your purchase!");
  }
}

  const cart = new ShoppingCart();
  cart.addItem("Shirt", 20, 2);
  cart.addItem("Jeans", 50, 1);
  cart.displayItems();
  cart.removeItem(1);
  cart.displayItems();
  cart.checkout();