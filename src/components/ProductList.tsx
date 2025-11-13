import { wixClientServer } from "@/lib/wixClientServer";
import { products } from "@wix/stores";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import Pagination from "./Pagination";

const PRODUCT_PER_PAGE = 8;

const ProductList = async ({
  categoryId,
  limit,
  searchParams,
}: {
  categoryId: string;
  limit?: number;
  searchParams?: any;
}) => {
  const params = await searchParams;
  const allProducts = [
    {
      _id: '1',
      name: 'Textured Loop Earrings',
      slug: 'textured-loop-earrings',
      price: { price: 269 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_8cbcee6500094796a3fc3730d52840f1~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_7157f1b241bd4a1c8f3360be859fde55~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 }
    },
    {
      _id: '2',
      name: 'Essential Oil Diffuser',
      slug: 'essential-oil-diffuser',
      price: { price: 119 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_b231b9c8053942b49508f464049db5c9~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_9d6ef0a55ff4434c9fa4af0e3b8e92a9~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 }
    },
    {
      _id: '3',
      name: 'Stainless Steel Water Bottle',
      slug: 'stainless-steel-water-bottle',
      price: { price: 199 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_1f43490f7e1845a5bf333f2784508a91~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_831ecd8998c14d6db1aab3c12c32fcb6~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 }
    },
    {
      _id: '4',
      name: 'Baseball Cap',
      slug: 'baseball-cap',
      price: { price: 68 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_71aca8b5483a4e5f80fb33cf76f9bc84~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_70f8de4fae82472aa2e1e1c9d4fac4fa~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 },
      ribbon: 'Sale'
    },
    {
      _id: '5',
      name: 'Solid Wood Chair',
      slug: 'solid-wood-chair',
      price: { price: 690 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_c93a1b96015f4f548df8d691e4b75f43~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_d2475ef5e62b4727850754bb0e3a3d0f~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 }
    },
    {
      _id: '6',
      name: 'Round Eyeglasses',
      slug: 'round-eyeglasses',
      price: { price: 80 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_56f1f1a7011f4352b97a7b2334c63d05~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_0bad35f84f1a4718b1f5a0e14732f930~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 },
      ribbon: 'New'
    },
    {
      _id: '7',
      name: 'Hydrating Eye Serum - Pre Order',
      slug: 'hydrating-eye-serum-pre-order',
      price: { price: 56 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_45964e1ca2d844958c7348510063a4df~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_87b5aa2bd35b4183890ed87ca496e67f~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a product description. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 0 }
    },
    {
      _id: '8',
      name: 'Ceramic Flower Vase',
      slug: 'ceramic-flower-vase',
      price: { price: 270 },
      media: { 
        mainMedia: { image: { url: 'https://static.wixstatic.com/media/22e53e_63dba6a8f31a4de7bfb453ed3d0a83dd~mv2.jpg' } }, 
        items: [{ image: { url: 'https://static.wixstatic.com/media/22e53e_dcb76c3c730749baa45fb6ad94798f7b~mv2.jpg' } }] 
      },
      additionalInfoSections: [{ title: 'shortDesc', description: "I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions." }],
      productType: 'physical',
      stock: { quantity: 10 },
      ribbon: 'Best Seller'
    }
  ];

  let products = allProducts;

  // Apply filters
  if (params?.name) {
    products = products.filter(p => p.name.toLowerCase().startsWith(params.name.toLowerCase()));
  }
  if (params?.type) {
    products = products.filter(p => p.productType === params.type);
  } else {
    products = products.filter(p => ['physical', 'digital'].includes(p.productType));
  }
  if (params?.min || params?.max) {
    products = products.filter(p => {
      const price = p.price.price;
      if (params.min && price <= parseFloat(params.min)) return false;
      if (params.max && price >= parseFloat(params.max)) return false;
      return true;
    });
  }

  // Apply sort
  if (params?.sort) {
    const [sortType, sortBy] = params.sort.split(" ");
    products.sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'price') {
        aVal = a.price.price;
        bVal = b.price.price;
      } else {
        aVal = a.name;
        bVal = b.name;
      }
      if (sortType === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  }

  // Pagination
  const currentPage = params?.page ? parseInt(params.page) : 0;
  const pageSize = limit || PRODUCT_PER_PAGE;
  const start = currentPage * pageSize;
  const end = start + pageSize;
  const paginatedProducts = products.slice(start, end);

  const hasPrev = currentPage > 0;
  const hasNext = end < products.length;

  return (
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      {paginatedProducts.map((product: any) => (
        <Link
          href={"/" + product.slug}
          className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
          key={product._id}
        >
          <div className="relative w-full h-80">
            <Image
              src={product.media?.mainMedia?.image?.url || "/product.png"}
              alt=""
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
            />
            {product.media?.items && (
              <Image
                src={product.media?.items[1]?.image?.url || "/product.png"}
                alt=""
                fill
                sizes="25vw"
                className="absolute object-cover rounded-md"
              />
            )}
            {product.ribbon && (
              <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
                {product.ribbon}
              </span>
            )}
          </div>
          <div className="flex justify-between">
            <span className="font-medium">{product.name}</span>
            <span className="font-semibold">${product.price?.price}</span>
          </div>
          {product.additionalInfoSections && (
            <div
              className="text-sm text-gray-500"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  product.additionalInfoSections.find(
                    (section: any) => section.title === "shortDesc"
                  )?.description || ""
                ),
              }}
            ></div>
          )}
          <button className="rounded-2xl ring-1 ring-lama text-lama w-max py-2 px-4 text-xs hover:bg-lama hover:text-white">
            Add to Cart
          </button>
        </Link>
      ))}
      {params?.cat || params?.name ? (
        <Pagination
          currentPage={currentPage}
          hasPrev={hasPrev}
          hasNext={hasNext}
        />
      ) : null}
    </div>
  );
};

export default ProductList;
