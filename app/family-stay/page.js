import StayPage from "@/components/StayPage";
import { stays } from "@/lib/stays";

const stay = stays.family;

export const metadata = {
  title: stay.metaTitle,
  description: stay.metaDescription,
  alternates: { canonical: stay.path },
};

export default function Page() {
  return <StayPage stay={stay} />;
}
