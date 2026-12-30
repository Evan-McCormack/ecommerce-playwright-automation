
import { test, expect } from '../../fixture/test';

test('Products page loads using fixtures', async ({ productsPage }) => {

    await expect(productsPage.productNames).toHaveCount(6);

});
