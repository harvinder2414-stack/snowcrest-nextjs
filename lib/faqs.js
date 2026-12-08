// Kept so older imports keep working. The real questions live in lib/faqData.js.
import { allHotelFaqs, pickFaqs, homeFaqIds } from "./faqData";

export const faqs = allHotelFaqs;
export const homeFaqs = pickFaqs(homeFaqIds);
