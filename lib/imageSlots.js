import { photos } from "./photos";

// ONE place that says which photo goes where on the site.
//
// To swap a photo on any page: change the photo KEY on the right.
// To add a new photo: copy it into public/images/, add one line for it in
// lib/photos.js (with a truthful alt text), then use its key here.
// Room photos are chosen separately, in lib/rooms.js (first key = main photo).

export const slotKeys = {
  homeHero: "exterior",          // big photo at the top of the homepage
  homeIntro: "balconyView",      // "Who we are" section on the homepage
  locationIntro: "balconyView",  // /luxe-vista (location page) top photo
  locationDistances: "exterior", // /luxe-vista, distances section
  offersIntro: "valleyViews",    // /offers
  aboutIntro: "lobby",           // /about
  stayFamily: "fs1",             // /family-stay
  stayCouple: "balconyView",     // /couple-stay
  stayGroup: "exterior",         // /group-stay
  shareImage: "kmv2",            // photo used when /gallery is shared
};

export function slot(name) {
  return photos[slotKeys[name]];
}
