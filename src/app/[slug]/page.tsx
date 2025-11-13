import Add from "@/components/Add";
import CustomizeProducts from "@/components/CustomizeProducts";
import ProductImages from "@/components/ProductImages";
import Reviews from "@/components/Reviews";
import { wixClientServer } from "@/lib/wixClientServer";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const SinglePage = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const slug = params.slug;

  const products = [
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

  const product = products.find(p => p.slug === slug);

  if (!product) {
    return notFound();
  }

  return (
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative flex flex-col lg:flex-row gap-16">
      {/* IMG */}
      <div className="w-full lg:w-1/2 lg:sticky top-20 h-max">
        <ProductImages items={product.media?.items} />
      </div>
      {/* TEXTS */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        {product.ribbon && (
          <span className="bg-red-500 text-white px-3 py-1 text-sm rounded w-max">
            {product.ribbon}
          </span>
        )}
        <h1 className="text-4xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.additionalInfoSections[0]?.description}</p>
        <div className="h-0.5 bg-gray-100" />
        <h2 className="font-medium text-2xl">${product.price?.price}</h2>
        <div className="h-0.5 bg-gray-100" />
        <Add
          productId={product._id!}
          variantId="00000000-0000-0000-0000-000000000000"
          stockNumber={product.stock?.quantity || 0}
        />
        <div className="h-0.5 bg-gray-100" />
        {product.additionalInfoSections?.map((section: any) => (
          <div className="text-sm" key={section.title}>
            <h4 className="font-medium mb-4">{section.title}</h4>
            <p>{section.description}</p>
          </div>
        ))}
        <div className="h-0.5 bg-gray-100" />
        {/* REVIEWS */}
        <h1 className="text-2xl">User Reviews</h1>
        <Suspense fallback="Loading...">
          <Reviews productId={product._id!} />
        </Suspense>
      </div>
    </div>
  );
};

export default SinglePage;
