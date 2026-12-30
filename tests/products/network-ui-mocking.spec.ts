import { test, expect } from '../../fixture/test';

test('should display an out-of-stock product correctly', async ({ page, mockProducts }) => {
  // Set up our reusable fixture
  await mockProducts.outOfStock();

  // Establish the website origin
  await page.goto('https://www.saucedemo.com');

  // Create demonstration interface
  await page.setContent(`
    <h1>Product Details</h1>
    <div id="product"></div>

    <script>
      async function loadProduct() {
        const response = await fetch('/api/products');
        const product = await response.json();

        document.querySelector('#product').innerHTML = \`
          <h2>\${product.name}</h2>
          <p>Price: €\${product.price}</p>
          <button id="add-to-cart"
            \${product.available ? '' : 'disabled'}>
            Add to Cart
          </button>
        \`;
      }

      loadProduct();
    </script>
  `);

  // Verify the product information
  await expect(page.getByText('Gaming Phone')).toBeVisible();

  await expect(page.getByText('Price: €799')).toBeVisible();

  await expect(page.getByRole('button', {
    name: 'Add to Cart'
  })).toBeDisabled();

});