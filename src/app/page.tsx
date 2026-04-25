"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Početna",
          id: "hero",
        },
        {
          name: "O nama",
          id: "about",
        },
        {
          name: "Ponuda",
          id: "products",
        },
        {
          name: "Kontakt",
          id: "contact",
        },
      ]}
      brandName="Slatki Bambi"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Uživajte u savršenstvu ukusa"
      description="Ručna izrada torti i kolača od najkvalitetnijih sastojaka."
      testimonials={[
        {
          name: "Jelena P.",
          handle: "@jelenap",
          testimonial: "Najlepše torte u gradu! Svaki put oduševe ukusom.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pair-dessert-with-cinnamon-cup-tea_140725-2894.jpg?_wi=1",
          imageAlt: "luxury cake photography pastry shop",
        },
        {
          name: "Marko N.",
          handle: "@markon",
          testimonial: "Kolači su kao iz snova, a usluga vrhunska.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/home-celebration-friends-family-festive-table_169016-3388.jpg?_wi=1",
          imageAlt: "luxury cake photography pastry shop",
        },
        {
          name: "Ana S.",
          handle: "@anas",
          testimonial: "Svakodnevno navratim po kafu i neki fini dezert.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-cake-plate-with-flower-marble-surface_114579-21194.jpg?_wi=1",
          imageAlt: "luxury cake photography pastry shop",
        },
        {
          name: "Petar V.",
          handle: "@petarv",
          testimonial: "Kvalitet i svežina su im prioritet, vidi se.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-baked-fruit-cake-delicious-sliced-with-red-cherries-inside-sugar-powder-inside-round-green-plate-pink_140725-23929.jpg?_wi=1",
          imageAlt: "luxury cake photography pastry shop",
        },
        {
          name: "Marija L.",
          handle: "@marijal",
          testimonial: "Personalizovane torte za rođendane su fenomenalne.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-woman-s-hand-holding-delicious-blueberry-round-cake-white-ceramic-plate_23-2148028522.jpg?_wi=1",
          imageAlt: "luxury cake photography pastry shop",
        },
      ]}
      buttons={[
        {
          text: "Pogledaj ponudu",
          href: "#products",
        },
        {
          text: "Kontakt",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/pair-dessert-with-cinnamon-cup-tea_140725-2894.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-eating-strawberry-cheesecake_158595-687.jpg",
          alt: "Customer profile 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/curly-girl-with-beatiful-smile-keeping-cup-coffee-looking-camera_7502-9179.jpg",
          alt: "Customer profile 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-rejoicing-woman-eats-tasty-croissant-home-unhealthy-food-concept_1153-8292.jpg",
          alt: "Customer profile 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-eating-piece-cake_171337-4070.jpg",
          alt: "Customer profile 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/excited-attractive-brunette-bday-girl-making-wish-birthday-cake-white-background_1258-128625.jpg",
          alt: "Customer profile 5",
        },
      ]}
      avatarText="Preko 500+ zadovoljnih kupaca"
      marqueeItems={[
        {
          type: "text",
          text: "100% Prirodni sastojci",
        },
        {
          type: "text",
          text: "Ručna izrada",
        },
        {
          type: "text",
          text: "Dostava na kućnu adresu",
        },
        {
          type: "text",
          text: "Bez veštačkih boja",
        },
        {
          type: "text",
          text: "Sveže svakog jutra",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Naša posvećenost ukusu"
      description={[
        "Naša poslastičarnica nudi širok izbor sveže pripremljenih torti, kolača i deserata napravljenih od kvalitetnih sastojaka.",
        "Svakodnevno pripremamo domaće kolače, kremaste poslastice i moderne deserte koji osvajaju ukusom i izgledom.",
        "Posvećeni smo kvalitetu, svežini i vrhunskoj usluzi kako bi svaki gost uživao u jedinstvenom slatkom iskustvu.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Torta Posebna",
          price: "od 3000 RSD",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-cake-plate-with-flower-marble-surface_114579-21194.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Domaći Keksići",
          price: "1200 RSD/kg",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-baked-fruit-cake-delicious-sliced-with-red-cherries-inside-sugar-powder-inside-round-green-plate-pink_140725-23929.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Moderni Mus Desert",
          price: "350 RSD",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-woman-s-hand-holding-delicious-blueberry-round-cake-white-ceramic-plate_23-2148028522.jpg?_wi=2",
        },
        {
          id: "4",
          name: "Premium Kafa",
          price: "200 RSD",
          imageSrc: "http://img.b2bpic.net/free-photo/assorted-biscuits-coffee-white-background-high-quality-photo_114579-22952.jpg",
        },
        {
          id: "5",
          name: "Slatki Paketi",
          price: "od 1500 RSD",
          imageSrc: "http://img.b2bpic.net/free-photo/front-close-view-delicious-sandwich-cookies-tied-yummy-dark-blue-desk-cake_140725-27479.jpg",
        },
        {
          id: "6",
          name: "Voćni Kolač",
          price: "280 RSD",
          imageSrc: "http://img.b2bpic.net/free-photo/piece-chocolate-truffle-cake-isolated-white-background_123827-19962.jpg",
        },
      ]}
      title="Naša ponuda"
      description="Uživajte u našim ručno rađenim slatkišima svakog dana."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Zašto Slatki Bambi?"
      description="Premium iskustvo kroz ručnu izradu."
      accordionItems={[
        {
          id: "1",
          title: "Sveže svakodnevno",
          content: "Sve naše poslastice se pripremaju ujutru pre otvaranja.",
        },
        {
          id: "2",
          title: "Premium sastojci",
          content: "Koristimo samo najbolju čokoladu, puter i lokalno voće.",
        },
        {
          id: "3",
          title: "Ručna izrada",
          content: "Svaki komad prolazi kroz ruke naših majstora poslastičara.",
        },
        {
          id: "4",
          title: "Personalizovane torte",
          content: "Izrađujemo torte po vašoj želji za sve važne datume.",
        },
      ]}
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/home-celebration-friends-family-festive-table_169016-3388.jpg?_wi=2"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jelena P.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-strawberry-cheesecake_158595-691.jpg",
        },
        {
          id: "2",
          name: "Marko N.",
          imageSrc: "http://img.b2bpic.net/free-photo/holidays-spring-party-concept-happy-cheerful-goodlooking-blond-woman-celebrating-birthday-holding-piece-cake-with-lit-candle-making-wish-look-amused-standing-pink-background_1258-93557.jpg",
        },
        {
          id: "3",
          name: "Ana S.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-eats-ppetizing-pancakes-decorated-with-berries-flowers_169016-23193.jpg",
        },
        {
          id: "4",
          name: "Petar V.",
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-cake_1098-15609.jpg",
        },
        {
          id: "5",
          name: "Marija L.",
          imageSrc: "http://img.b2bpic.net/free-photo/holidays-celebration-dreamy-birthday-girl-making-wish-looking-up-hopeful-holding-bday-cake_1258-83794.jpg",
        },
      ]}
      cardTitle="Šta naši gosti kažu"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Da li vršite dostavu?",
          content: "Da, vršimo dostavu torti na teritoriji opštine.",
        },
        {
          id: "2",
          title: "Kako naručiti tortu?",
          content: "Možete nas kontaktirati telefonom ili lično u radnji.",
        },
        {
          id: "3",
          title: "Radno vreme?",
          content: "Otvoreni smo svakog dana do 19:00 časova.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cake-pan-with-basket-apples_23-2148368328.jpg"
      mediaAnimation="slide-up"
      title="Često postavljana pitanja"
      description="Saznajte više o našem radu."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Kontaktirajte nas"
      title="Slatki Bambi - Novi Banovci"
      description="Svetosavska 85, Novi Banovci | Tel: 062 8923363 | Svaki dan do 19:00"
      buttons={[
        {
          text: "Pozovite odmah",
          href: "tel:0628923363",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Početna",
              href: "#hero",
            },
            {
              label: "O nama",
              href: "#about",
            },
            {
              label: "Ponuda",
              href: "#products",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
            {
              label: "Kontakt",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Slatki Bambi"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
