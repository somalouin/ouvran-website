import Image from "next/image";

const marqueeItems = Array.from({ length: 8 }, (_, index) => index);

export function Carousel() {
  return (
    <div
      className="marquee shrink-0 overflow-hidden border-t-2 border-black bg-[#40456A] py-1.5 text-[#F99D1B]"
      aria-hidden
    >
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={index} className="marquee-item">
            <Image
              src="/icon-header.svg"
              alt=""
              width={24}
              height={24}
              className="shrink-0"
            />
            <span className="lowercase">ouvran golf</span>
          </span>
        ))}
      </div>
    </div>
  );
}
