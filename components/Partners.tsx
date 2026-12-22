import Image from "next/image";

export default function Partners() {
  return (
    <section id="partners" aria-labelledby="partner-title" className="scroll-mt-20 border-b border-line px-6 py-10 text-center sm:py-12">
      <h2 id="partner-title" className="mono mx-auto w-fit rounded-[4px] bg-mist px-2.5 py-1.5">
        Our trusted partner
      </h2>
      <div className="mx-auto mt-5 flex max-w-2xl items-center gap-5 sm:gap-8">
        <span className="h-px flex-1 bg-line" />
        <Image
          src="/emaar-misr.svg"
          alt="Emaar Misr"
          width={200}
          height={78}
          className="h-auto w-40 sm:w-50"
        />
        <span className="h-px flex-1 bg-line" />
      </div>
    </section>
  );
}
