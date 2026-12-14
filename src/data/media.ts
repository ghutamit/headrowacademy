import c007 from "@/assets/c007.jpg.asset.json";
import c009 from "@/assets/c009.jpg.asset.json";
import c011 from "@/assets/c011.jpg.asset.json";
import c013 from "@/assets/c013.jpg.asset.json";
import c015 from "@/assets/c015.jpg.asset.json";
import c025 from "@/assets/c025.jpg.asset.json";
import c029 from "@/assets/c029.jpg.asset.json";
import c033 from "@/assets/c033.jpg.asset.json";
import c045 from "@/assets/c045.jpg.asset.json";
import c048 from "@/assets/c048.jpg.asset.json";
import c052 from "@/assets/c052.jpg.asset.json";
import c054 from "@/assets/c054.jpg.asset.json";
import c059 from "@/assets/c059.jpg.asset.json";
import restoration from "@/assets/bopt-restoration-pair.jpg.asset.json";
import logoWhite from "@/assets/Headrow_Academy_Logo_Rectangle_White.png.asset.json";
import logoBlack from "@/assets/Headrow_Academy_Logo_Rectangle_Black.png.asset.json";
import logoSquareWhite from "@/assets/Headrow_Academy_Logo_Square_White.png.asset.json";
import heroImplantAsset from "@/assets/hero-il-white-hd.jpg.asset.json";
import implant from "@/assets/implant.jpg";
import handson from "@/assets/handson.jpg";
import lecture from "@/assets/lecture.jpg";

/** Clinical photography from the HEADROW Academy BOPT e-book. */
export const clinical = {
  planning: c007.url, // Fig 3, pre-op planning of zenith positions
  labProvisionals: c015.url, // Fig 4, lab-fabricated provisionals
  relined: c009.url, // Fig 5, relined provisionals on seating
  zenith40: c011.url, // Fig 6, desired zenith achieved after 40 days
  final4y: c013.url, // Fig 7, final restorations at 4 years
  preparation: c025.url,
  tissue1: c029.url,
  tissue2: c033.url,
  burs: c045.url,
  diagram: c048.url,
  tissue3: c052.url,
  tissue4: c054.url,
  caseSplit: c059.url,
  crown: restoration.url, // Supplied final restorations: internal and external views, combined horizontally
};

export const brand = {
  logoWhite: logoWhite.url,
  logoBlack: logoBlack.url,
  logoSquareWhite: logoSquareWhite.url,
};

/** Hero: original catalogue implant photographs composited into illustrated teeth at matching heights. */
export const renders = { heroImplant: heroImplantAsset.url, implant, handson, lecture };
