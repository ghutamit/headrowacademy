import { implantMedia } from "@/data/implant-media";

export function ImplantTrainingImage({ image }: { image: keyof typeof implantMedia }) {
  const item = implantMedia[image];
  return <section className="bg-background"><div className="container-x py-8 md:py-12"><img src={item.src} alt={item.alt} loading="lazy" width={1536} height={1024} className="mx-auto h-auto w-full max-w-5xl object-contain" /></div></section>;
}