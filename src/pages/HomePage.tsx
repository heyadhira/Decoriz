import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ProductCard } from "../components/ProductCard";
import { Star, Leaf, Palette, Brush, ShieldCheck, Play } from "lucide-react";
import { projectId, publicAnonKey } from "../utils/supabase/info";

import AOS from "aos";
import "aos/dist/aos.css";

import canva from "../assets/canva.jpg";
import heroImage from "../assets/hero.jpg";
import owl from "../assets/owl.jpg";
import owlf from "../assets/owlf.jpg";
import viratImage from "../assets/virat.jpg";
import colorImage from "../assets/color.jpg";
import ramaImage from "../assets/lordrama.jpg";
import image1 from "../assets/1.jpg";
import image2 from "../assets/2.jpg";
import image3 from "../assets/3.jpg";
import image4 from "../assets/4.jpg";
import image5 from "../assets/5.jpg";
import heroMobile from "../assets/owlmobile.jpg";
import batman from "../assets/batman.png";
import monkey from "../assets/monkey.png";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from "../components/ui/carousel";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  createdAt?: string;
}

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  profileImage?: string;
}

interface VideoItem {
  id: string;
  title: string;
  url: string;
  caption?: string;
  thumbnail?: string;
  productId?: string | null;
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroApi, setHeroApi] = useState<CarouselApi | null>(null);
  const [formatFilter, setFormatFilter] = useState<'All' | 'Rolled' | 'Canvas' | 'Frame'>('All');
  const [bestApi, setBestApi] = useState<CarouselApi | null>(null);
  const [bestSelected, setBestSelected] = useState(0);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [faqsLoading, setFaqsLoading] = useState(true);
  const [testApi, setTestApi] = useState<CarouselApi | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [watchVideos, setWatchVideos] = useState<VideoItem[]>([]);
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [justInApi, setJustInApi] = useState<CarouselApi | null>(null);

  const computeTags = () => {
    const words = new Set<string>();
    featuredProducts.forEach((p:any) => {
      (p.name || '').split(/\s+/).forEach((w:string) => {
        const clean = w.replace(/[^A-Za-z]/g, '');
        const pick = clean.toLowerCase();
        const allow = ['lion','zebra','owl','rama','virat','horses','canvas','frame','black'];
        if (allow.includes(pick)) words.add(clean.charAt(0).toUpperCase()+clean.slice(1).toLowerCase());
      });
    });
    const list = Array.from(words);
    return list.length ? list.slice(0, 6) : ['Lion','Black','Rama','Owl','Virat','Horses'];
  };
  const tags = computeTags();

  useEffect(() => {
    fetchHomeData();
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const fetchHomeData = async () => {
    try {
      const productsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-52d68140/products`,
        { headers: { Authorization: `Bearer ${publicAnonKey}` } }
      );
      const productsData = await productsRes.json();
      setFeaturedProducts(productsData.products?.slice(0, 8) || []);
      const allProducts: Product[] = productsData.products || [];
      const sortedNew = [...allProducts].sort((a: any, b: any) => {
  const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
  const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
  return tb - ta;
});

setNewProducts(sortedNew.slice(0, 6));


      const testimonialsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-52d68140/testimonials`,
        { headers: { Authorization: `Bearer ${publicAnonKey}` } }
      );
      const testimonialsData = await testimonialsRes.json();
      setTestimonials(testimonialsData.testimonials?.slice(0, 4) || []);

      const videosRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-52d68140/videos`,
        { headers: { Authorization: `Bearer ${publicAnonKey}` } }
      );
      const videosData = await videosRes.json();
      setWatchVideos((videosData.videos || []).slice(0, 4));
    } catch (error) {
      console.error("Homepage fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!heroApi) return;
    const id = setInterval(() => {
      try { heroApi.scrollNext(); } catch {}
    }, 2000);
    return () => clearInterval(id);
  }, [heroApi]);

  useEffect(() => {
    fetchFaqs();
  }, []);

  useEffect(() => {
    if (!testApi) return;
    const id = setInterval(() => {
      try { testApi.scrollNext(); } catch {}
    }, 2500);
    return () => clearInterval(id);
  }, [testApi]);

  useEffect(() => {
    if (!justInApi) return;
    const id = setInterval(() => {
      try { justInApi.scrollNext(); } catch {}
    }, 3000);
    return () => clearInterval(id);
  }, [justInApi]);

  

  const fetchFaqs = async () => {
    try {
      setFaqsLoading(true);
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-52d68140/faqs`);
      const data = await res.json();
      setFaqs(data.faqs || []);
    } catch {}
    finally { setFaqsLoading(false); }
  };

  useEffect(() => {
    if (!bestApi) return;

    const onSelect = () => {
      setBestSelected(bestApi.selectedScrollSnap());
    };

    bestApi.on("select", onSelect);

    const interval = setInterval(() => {
      try { bestApi.scrollNext(); } catch {}
    }, 2000);

    return () => {
      bestApi.off("select", onSelect);
      clearInterval(interval);
    };
  }, [bestApi]);

  const bestSellerRef = React.useRef<HTMLDivElement | null>(null);

  const scrollBestSellerLeft = () => {
    if (!bestSellerRef.current) return;
    const { clientWidth } = bestSellerRef.current;
    bestSellerRef.current.scrollBy({ left: -clientWidth, behavior: "smooth" });
  };

  const scrollBestSellerRight = () => {
    if (!bestSellerRef.current) return;
    const { clientWidth } = bestSellerRef.current;
    bestSellerRef.current.scrollBy({ left: clientWidth, behavior: "smooth" });
  };

  const [viewportW, setViewportW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [newApi, setNewApi] = useState<CarouselApi | null>(null);

  useEffect(() => {
    if (!newApi) return;
    const id = setInterval(() => {
      try { 
        newApi.scrollNext(); 
      } catch {}
    }, 3000);
    return () => clearInterval(id);
  }, [newApi]);

  const heroImagesDesktop = [owl, batman, monkey];
  const heroImagesMobile = [owl, batman, monkey];

  const heroImages = viewportW < 768 ? heroImagesMobile : heroImagesDesktop;

  return (
    <div className="min-h-screen dark-theme content-offset">
      <Navbar />
      <section className="hero-section">
        <Carousel
  key={newProducts.length}
  opts={{
    loop: true,
    align: "center",
    slidesToScroll: 1,
  }}
  setApi={setJustInApi}
  className="w-full"
>

          <CarouselContent className="ml-0 gap-0">
            {heroImages.map((src, idx) => (
              <CarouselItem key={idx} className="basis-full min-w-full pl-0">
                <div className="relative w-full">
                  <img src={src} alt="Hero" className="hero-image" />
                  <div
                    className="hero-overlay"
                    style={{ background: "rgba(0,0,0,0.45)" }}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="hidden lg:flex" />
          <CarouselNext className="hidden lg:flex" />
        </Carousel>
        <div className="hero-content mt-8">
          <div className="hero-container p-4 sm:p-8 text-center sm:text-left">
            <h1 className="hero-title">
              <span className="text-white">Discover</span>{" "}
              <span className="accent">300+</span>{" "}
              <span className="text-white">Modern</span>
            </h1>
            <h2 className="custom-heading">
              <span className="text-white">Wall Frames</span>
            </h2>
            <div className="hero-buttons justify-center sm:justify-start">
              <Link
                to="/shop"
                className="premium-btn hero-glow-btn"
                style={{ backgroundColor: '#14b8a6', color: '#0b1220', fontWeight: 600, borderRadius: 9999, padding: '1rem 2.25rem' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0d9488'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#14b8a6'; }}
              >
                Shop Now
              </Link>
              <Link
                to="/contact"
                className="hero-glow-btn"
                style={{ backgroundColor: 'transparent', color: '#ffffff', fontWeight: 600, borderRadius: 9999, padding: '1rem 2.25rem', border: '1px solid #e5e7eb' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#14b8a6'; e.currentTarget.style.borderColor = '#14b8a6'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = '#e5e7eb'; }}
              >
                Contact us
              </Link>
            </div>
            <div className="hero-caption sm:pl-4">300+ Collection of premium frame</div>
          </div>
        </div>
      </section>

      <section className="best-section max-w-7xl mx-auto px-4 py-16 lg:py-20 relative overflow-hidden">
        <div className="text-center mb-8 fade-up">
          <h2 className="custom-heading">
            <span className="text-[#3b2f27]">Explore</span>
            <span style={{ color: '#14b8a6' }}> Frames</span> for Every Room
          </h2>
        </div>

        <div className="flex justify-center gap-3 mb-12">
          {(['All','Canvas', 'Frame'] as const).map(opt => (
            <button
              key={opt}
              onClick={() => setFormatFilter(opt)}
              className={`pill ${formatFilter === opt ? 'active' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                <div className="skeleton skeleton-img" style={{ aspectRatio: '4 / 5' }} />
                <div className="p-4">
                  <div className="skeleton skeleton-line lg w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative mb-12">
            <Carousel
              opts={{ loop: true, align: "center", slidesToScroll: 1 }}
              setApi={setBestApi}
              className="w-full overflow-hidden"
            >
              <CarouselContent className="gap-6">
                {featuredProducts
                  .filter((p: any) => formatFilter === "All" ? true : p.format === formatFilter)
                  .map((p: any, idx: number) => {
                    const total = featuredProducts.filter((x: any) =>
                      formatFilter === "All" ? true : x.format === formatFilter
                    ).length;

                    const leftIndex = (bestSelected - 1 + total) % total;
                    const rightIndex = (bestSelected + 1) % total;

                    const isCenter = idx === bestSelected;
                    const isLeft = idx === leftIndex;
                    const isRight = idx === rightIndex;

                    let positionClass = "best-item-side";
                    if (isCenter) positionClass = "";
                    else if (isLeft) positionClass = "best-item-left";
                    else if (isRight) positionClass = "best-item-right";

                    return (
                      <CarouselItem
                        key={p.id || idx}
                        className="best-carousel-item basis-full sm:basis-1/2 lg:basis-1/3 flex justify-center"
                      >
                        <Link to={`/product/${p.id}`} className={`best-item ${positionClass}`}>
                          <div className="best-card cursor-pointer"
                            style={{ aspectRatio: isCenter ? "4 / 5" : "4 / 4" }}
                          >
                            <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
                            <div className="best-caption">{p.name}</div>
                          </div>
                        </Link>
                      </CarouselItem>
                    );
                  })}
              </CarouselContent>

              <CarouselPrevious className="best-nav-btn left-0">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </CarouselPrevious>

              <CarouselNext className="best-nav-btn right-0">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </CarouselNext>
            </Carousel>

            <div className="best-click-left" onClick={() => bestApi?.scrollPrev()}></div>
            <div className="best-click-right" onClick={() => bestApi?.scrollNext()}></div>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-20 relative overflow-hidden bg-white">
        <div className="text-center mb-8">
          <h2 className="custom-heading">
            <span className="text-[#3b2f27]">Watch</span>
            <span style={{ color: '#14b8a6' }}> & Buy</span>
          </h2>
          <p className="text-gray-600">See frames in action and shop the look</p>
        </div>

        {watchVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {watchVideos.map((v) => {
              const isYouTube = /youtube\.com|youtu\.be/.test(v.url || '');
              const ytIdMatch = v.url?.match(/v=([^&]+)/) || v.url?.match(/youtu\.be\/([^?]+)/) || v.url?.match(/embed\/([^?]+)/);
              const ytId = ytIdMatch ? ytIdMatch[1] : '';
              const thumb = v.thumbnail || (isYouTube && ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : owl);
              return (
                <Link key={v.id} to="/shop-by-videos" className="relative rounded-xl overflow-hidden group soft-card bg-white border">
                  <img src={thumb} alt={v.title} className="w-full aspect-video object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <p className="font-semibold truncate" style={{ color: '#0f172a' }}>{v.title || 'Watch & Buy'}</p>
                    <span className="pill active">Explore</span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-gray-500">No videos available yet.</p>
        )}

        <div className="text-center mt-8">
          <Link to="/shop-by-videos" className="premium-btn-white rounded-xl inline-block px-6 py-3">
            View All Videos
          </Link>
        </div>
      </section>

      <section
        className="py-16 lg:py-20 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${colorImage})` }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0f172a91 0%",
            backdropFilter: "blur(2px)",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 fade-left">
              <h2
                className="
                  font-bold text-white leading-tight pb-6
                  text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                "
              >
                <span className="text-white">Custom</span> <br />

                <span
                  className="
                    italic font-serif text-white block
                    text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                  "
                >
                  Canvas
                </span>
              </h2>

              <div className="w-14 h-14 border-2 border-gray-300 rounded-full float-circle"></div>

              <Link
                to="/shop?category=Canvas"
                className="inline-block px-6 py-3 rounded-lg premium-btn text-white font-semibold"
                style={{ backgroundColor: '#14b8a6' }}
              >
                Shop Now
              </Link>
            </div>

            <div className="fade-right relative">
              <div className="curved-image-card">
                <img src={canva} alt="Canvas" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 relative best-section">
        <div className="absolute right-8 top-12 hidden lg:flex flex-col gap-2">
          <div className="w-10 h-10 border-2 rounded" style={{ borderColor: "#334155" }}></div>
          <div className="w-10 h-10 border-2 rounded" style={{ borderColor: "#334155" }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title font-extrabold">
              Why Choose us
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: "#cbd5e1" }}>
              Your confidence in our products is paramount. We stand behind every
              piece with unwavering guarantee and dedication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: "Sourcing",
                desc: "Ethically sourced materials from sustainable forests and trusted artisan partners worldwide.",
                icon: Leaf,
              },
              {
                title: "Design",
                desc: "Contemporary and timeless designs crafted to complement any home aesthetic perfectly.",
                icon: Palette,
              },
              {
                title: "Crafting",
                desc: "Handcrafted by skilled artisans using time-honored techniques and precision tools.",
                icon: Brush,
              },
              {
                title: "Quality Assurance",
                desc: "Every frame undergoes rigorous quality checks to ensure it meets our standards.",
                icon: ShieldCheck,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="curve-card curve-reflection fade-up soft-card"
                style={{
                  borderRadius: "50px",
                  padding: "22px",
                  minHeight: "30px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  border: "2px solid #14b8a6",
                }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-3"
                  style={{
                    backgroundColor: "#14b8a6",
                    boxShadow: "inset 0 2px 6px rgba(0,0,0,.06), 0 6px 12px rgba(0,0,0,.08)",
                  }}
                >
                  {(() => {
                    const Icon = (item as any).icon;
                    return <Icon className="w-10 h-10" color="#ffffff" />;
                  })()}
                </div>

                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "Georgia, serif", color: "#e5e7eb" }}
                >
                  {item.title}
                </h3>

                <p className="leading-relaxed" style={{ color: "#cbd5e1" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-20 relative overflow-hidden bg-white">
        <div className="text-center mb-10">
          <h2 className="custom-heading">
            <span className="text-[#3b2f27]">Just in,</span>
            <span className="accent"> fresh off our desks.</span>
          </h2>

          <div className="flex items-center justify-center gap-3 mt-2">
            <span className="w-2 h-2 rounded-full bg-[#3b2f27]"></span>
            <span className="w-40 border-t border-[#3b2f27]"></span>
            <span className="w-2 h-2 rounded-full bg-[#3b2f27]"></span>
          </div>

          <p className="mt-3 text-gray-500">New arrivals curated by our design team</p>
        </div>

        {newProducts.length > 0 ? (
          <div className="relative">
            <Carousel
              opts={{
                loop: true,
                align: "center",
                slidesToScroll: 1,
                skipSnaps: false,
                dragFree: true,
                containScroll: "trimSnaps"
              }}
              setApi={setJustInApi}
              className="w-full"
            >
              <CarouselContent className="gap-4 sm:gap-6">
                {newProducts.map((p) => (
                  <CarouselItem
                    key={p.id}
                    className="basis-[280px] sm:basis-[320px] lg:basis-[280px]"
                  >
                    <Link
                      to={`/product/${p.id}`}
                      aria-label={p.name}
                      className="soft-card group block rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md transition-all"
                    >
                      <div className="relative w-full pt-[125%] overflow-hidden">
  <img
    src={p.image}
    alt={p.name}
    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
  />
</div>

                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="hidden sm:flex -left-10 lg:-left-12" />
              <CarouselNext className="hidden sm:flex -right-10 lg:-right-12" />
            </Carousel>

            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10"
              style={{ backgroundImage: "linear-gradient(to right, #ffffff, transparent)" }}
            ></div>
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10"
              style={{ backgroundImage: "linear-gradient(to left, #ffffff, transparent)" }}
            ></div>
          </div>
        ) : (
          <p className="text-center text-gray-500">No new arrivals yet.</p>
        )}
      </section>

      <section
        className="relative py-14 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat cover-fit"
        style={{
          backgroundImage: `url(${viratImage})`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0f172a91 0%",
            backdropFilter: "blur(2px)",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10 md:gap-14 items-center z-[5]">
          <div className="fade-left space-y-6 text-white">
            <div className="flex gap-3 opacity-70">
              <div className="w-8 h-8 md:w-10 md:h-10 border-2 rounded float-box border-white/60"></div>
              <div className="w-8 h-8 md:w-10 md:h-10 border-2 rounded float-box border-white/60"></div>
            </div>

            <div className="space-y-1 md:space-y-3">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Wall
              </h2>

              <h1 className="font-serif font-extrabold italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
                Art
              </h1>

              <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Collection
              </h2>
            </div>

            <p className="text-sm sm:text-base md:text-lg max-w-sm">
              <span className="text-gray-900 font-extrabold"> Discover our curated collection of premium wall décor frames—from elegant
              minimalist pieces to luxurious handcrafted artwork.</span>
            </p>

            <Link
              to="/shop"
              className="premium-btn-white rounded-xl inline-block text-sm md:text-base px-6 py-3"
            >
              Explore Collection
            </Link>

            <div className="pt-2 md:pt-6 pb-6">
              <div className="promo-badge scale-75 sm:scale-90 md:scale-100">
                <div className="inner">
                  <div className="up">UP TO</div>
                  <div className="num">40%</div>
                  <div className="off">OFF</div>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-right relative pb-6">
            <div className="curved-image-card">
              <img
                src={viratImage}
                className="w-full h-auto object-cover rounded-xl"
                alt="Decor"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {loading ? (
        <section className="py-16 lg:py-20 bg-[#faf7f4]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="p-6 rounded-lg bg-white shadow-sm">
                  <div className="flex items-start mb-4 gap-3">
                    <div className="skeleton rounded-full w-12 h-12" />
                    <div className="flex-1 space-y-2">
                      <div className="skeleton skeleton-line lg w-1/2" />
                      <div className="skeleton skeleton-line sm w-1/3" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="skeleton skeleton-line lg w-full" />
                    <div className="skeleton skeleton-line lg w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : testimonials.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#faf7f4] relative">

          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center">
              <h2 className="custom-heading" style={{ fontWeight: 700 }}>
                What <span style={{ color: '#14b8a6' }}>People </span>Says <span style={{ color: '#14b8a6' }}>About </span>Us
              </h2>
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-2 h-2 rounded-full bg-black"></span>
                <span className="w-40 border-t border-black"></span>
                <span className="w-2 h-2 rounded-full bg-black"></span>
              </div>
              <p className="text-gray-600">Real transformations from discerning homeowners who trust Decorizz</p>
            </div>

            <div className="mb-12 mt-6">
              <Carousel opts={{ loop: true, align: "center", slidesToScroll: 1 }} setApi={setTestApi} className="w-full overflow-hidden testimonial-carousel">
                <CarouselContent className="ml-0 sm:ml-2 gap-4 sm:gap-6">
                  {testimonials.map((t) => (
                   <CarouselItem
  key={t.id}
  className="testimonial-item flex-none w-full sm:w-1/2 lg:w-1/3 px-2"
  data-slot="carousel-item"
>
 <div
  className="soft-card bg-white border rounded-xl flex flex-col justify-between min-h-[220px]"
  data-aos="fade-up"
 >
   <div className="p-4 sm:p-6">

    {/* PROFILE */}
    <div className="flex items-start mb-4 gap-3">
      <img
        src={t.profileImage || ""}
        alt={t.name}
        className="w-12 h-12 rounded-full object-cover bg-gray-100 flex-shrink-0 img-fade"
      />

      <div className="flex-1">
        <p className="text-gray-900 font-semibold">{t.name}</p>

        <div className="flex mt-1">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 text-yellow-400"
              style={{ fill: "#facc15" }}
            />
          ))}
        </div>
      </div>
    </div>

    {/* TEXT – strict 3-line clamp */}
    <p className="text-gray-700 leading-relaxed line-clamp-3 flex-1">
      {t.text}
    </p>
   </div>
 </div>
</CarouselItem>


                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden lg:flex" />
                <CarouselNext className="hidden lg:flex" />
              </Carousel>
            </div>

            <div className="text-center"> 
              <Link 
                to="/testimonials" 
                className="pill active" 
      
                
              > 
                View Customer Gallery 
              </Link> 
            </div> 
          </div> 
        </section> 
      )}

      {/* FAQ Section */}
{faqsLoading ? (
  <section className="max-w-7xl mx-auto px-4 py-16">
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-xl border bg-white shadow-sm p-4">
          <div className="skeleton skeleton-line lg w-2/3 mb-2" />
          <div className="skeleton skeleton-line lg w-full mb-2" />
          <div className="skeleton skeleton-line lg w-5/6" />
        </div>
      ))}
    </div>
  </section>
) : faqs.length > 0 && (
  <section className="faq-dark mb-12">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="custom-heading">FAQs</h2>
      <div className="faq-list">
        {faqs.map((f) => {
  const isOpen = openFaq === f.id;

  return (
    <details
      key={f.id}
      open={isOpen}
      className="faq-item group"
      onClick={(e) => {
        e.preventDefault(); // stop default open/close
        setOpenFaq(isOpen ? null : f.id); // toggle logic
      }}
    >
      <summary className="faq-summary">
        <span className="faq-icon">
          <span className={`plus ${isOpen ? "hidden" : "inline"}`}>+</span>
          <span className={`minus ${isOpen ? "inline" : "hidden"}`}>−</span>
        </span>
        <span className="faq-question">{String(f.question).toUpperCase()}</span>
      </summary>

      {isOpen && (
        <div className="faq-answer">
          {f.answer}
        </div>
      )}
    </details>
  );
})}

      </div>
    </div>
  </section>
)}

      <Footer />
     

    </div>
  );
}
