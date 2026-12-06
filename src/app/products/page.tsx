import Image from "next/image";

const products = [
  {
    name: "Driver Headcover",
    image: "/driver-01.png",
    alt: "Driver headcover",
  },
  {
    name: "Fairway Wood Headcover",
    image: "/driver-01.png",
    alt: "Fairway wood headcover",
  },
];

export default function ProductsPage() {
  return (
    <div className="h-full min-h-0 grid grid-cols-1 sm:grid-cols-2 border border-black">
      {products.map((product, index) => (
        <article
          key={product.name}
          className={`flex min-h-0 flex-col gap-4 p-6 sm:p-8 ${
            index === 0
              ? "border-b border-black sm:border-b-0 sm:border-r"
              : ""
          }`}
        >
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Image
              src={product.image}
              alt={product.alt}
              width={320}
              height={240}
              className="max-h-full w-auto object-contain"
            />
          </div>

          <div className="flex shrink-0 flex-col items-center gap-1 text-center">
            <p className="m-0 text-[22px]">{product.name}</p>
            <button type="button" className="btn btn-disabled" disabled>
              Join waiting list
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
