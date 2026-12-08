import Image from "next/image";

const marqueeItems = Array.from({ length: 8 }, (_, index) => index);

export function Carousel() {
  return (
    <div
      className="marquee shrink-0 overflow-hidden border-b-2 border-black bg-[#C2612C] py-2 text-white"
      aria-hidden
    >
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={index} className="marquee-item">
            <Image
              src="/icon-header.svg"
              alt=""
              width={36}
              height={36}
              className="shrink-0"
            />
            <span className="lowercase">ouvran golf</span>
          </span>
        ))}
      </div>
    </div>
  );
}
