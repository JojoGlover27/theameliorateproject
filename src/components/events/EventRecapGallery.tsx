import { useEffect, useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export default function EventRecapGallery({ slides }: { slides: { url: string; alt: string }[] }) {
  const [enlarged, setEnlarged] = useState<number | null>(null);
  const enlargeTrigger = useRef<HTMLButtonElement | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setActive(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);

  const selected = enlarged === null ? undefined : slides[enlarged];
  if (!slides.length) return <p className="text-sm text-muted-foreground leading-relaxed">The workshop recap slides will be shared here soon.</p>;

  return <>
    <Carousel setApi={setApi} opts={{ loop: false }} aria-label="Workshop recap slides" className="max-w-2xl mx-auto">
      <CarouselContent>{slides.map((slide, index) => <CarouselItem key={slide.url} aria-label={`Slide ${index + 1} of ${slides.length}`} aria-hidden={index !== active}>
        <figure><img src={slide.url} alt={slide.alt} className="w-full aspect-[4/5] max-h-[70vh] object-contain" loading="lazy" /><figcaption className="flex items-center justify-between gap-3 py-3"><span className="text-sm text-muted-foreground">{index + 1} / {slides.length}</span><Button variant="outline" size="icon" tabIndex={index === active ? 0 : -1} title={`Enlarge slide ${index + 1}`} aria-label={`Enlarge slide ${index + 1}`} onClick={event => { enlargeTrigger.current = event.currentTarget; setEnlarged(index); }}><ZoomIn aria-hidden="true" /></Button></figcaption></figure>
      </CarouselItem>)}</CarouselContent>
      <div className="flex items-center justify-between gap-3 mt-2"><p aria-live="polite" className="text-sm text-muted-foreground">Slide {active + 1} of {slides.length}</p><div className="flex gap-3"><CarouselPrevious className="static translate-x-0 translate-y-0 h-11 w-11" /><CarouselNext className="static translate-x-0 translate-y-0 h-11 w-11" /></div></div>
    </Carousel>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setEnlarged(null); }}><DialogContent onCloseAutoFocus={event => { event.preventDefault(); enlargeTrigger.current?.focus(); }} className="max-w-5xl w-[calc(100%-2rem)] max-h-[90vh] overflow-auto motion-reduce:animate-none tint-pink">
      <DialogTitle>Workshop recap · Slide {enlarged === null ? "" : enlarged + 1}</DialogTitle><DialogDescription className="sr-only">Enlarged workshop recap slide.</DialogDescription>
      {selected && <img src={selected.url} alt={selected.alt} className="w-full max-h-[72vh] object-contain" />}
    </DialogContent></Dialog>
  </>;
}
