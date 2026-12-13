import Image from "next/image";

const products = [
  {
    name: "Driver Headcover",
    image: "/driver-01.png",
    alt: "Driver headcover",
  },
  {
    name: "Fairway Wood Headcover",
    image: null,
    alt: "Fairway wood headcover",
  },
];

export default function ProductsPage() {
  return (
    <div className="grid min-h-full grid-cols-1 border-black lg:grid-cols-2 lg:border-x-2">
      {products.map((product, index) => (
        <article
          key={product.name}
          className={`flex min-h-0 flex-col gap-4 p-6 sm:p-8 ${
            index === 0
              ? "border-b-2 border-black lg:border-b-0 lg:border-r-2"
              : ""
          }`}
        >
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.alt}
                width={320}
                height={240}
                className="max-h-full w-auto object-contain"
              />
            ) : (
              <svg
                viewBox="0 0 320 320"
                width={320}
                height={320}
                aria-hidden
                className="h-auto max-h-full w-auto max-w-full"
              >
                <text
                  x="160"
                  y="160"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={360}
                  fill="currentColor"
                >
                  ?
                </text>
              </svg>
            )}

            <span className="pointer-events-none absolute top-1 right-1 -rotate-6 select-none border-2 border-black bg-[#40456A] px-2 py-0.5 text-sm font-semibold tracking-wide text-[#F99D1B] shadow-[2px_2px_0_0_#000] sm:top-2 sm:right-2 sm:px-3 sm:py-1 sm:text-base sm:shadow-[3px_3px_0_0_#000]">
              * coming soon! *
            </span>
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
