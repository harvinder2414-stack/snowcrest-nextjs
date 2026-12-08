import StayPage from "@/components/StayPage";
import { stays } from "@/lib/stays";
import { withSocial } from "@/lib/seo";

const stay = stays.couple;

export const metadata = withSocial({
  title: stay.metaTitle,
  description: stay.metaDescription,
  alternates: { canonical: stay.path },
});

export default function Page() {
  return <StayPage stay={stay} />;
}
