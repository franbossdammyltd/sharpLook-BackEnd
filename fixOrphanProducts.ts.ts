// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();
// const DEFAULT_VENDOR_ID = '68e8faa6baf353c15c60a8fd'; // replace with a valid vendor ID

// async function fixOrphanProducts() {
//   // Use $queryRaw to find orphan products
//   const orphanProducts = await prisma.$queryRaw<
//     { id: string; productName: string }[]
//   >`SELECT id, "productName" FROM "Product" WHERE "vendorId" IS NULL`;

//   if (orphanProducts.length === 0) {
//     console.log('All products have a vendor ✅');
//     return;
//   }

//   console.log(`Found ${orphanProducts.length} products without a vendor:`);
//   console.table(orphanProducts);

//   // Assign default vendor
//   const updatePromises = orphanProducts.map((product) =>
//     prisma.product.update({
//       where: { id: product.id },
//       data: { vendorId: DEFAULT_VENDOR_ID },
//     })
//   );

//   await Promise.all(updatePromises);

//   console.log('✅ Assigned default vendor to all orphan products');
// }

// fixOrphanProducts()
//   .catch(console.error)
//   .finally(() => prisma.$disconnect());
