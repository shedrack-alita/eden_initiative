import { pages } from "../content";
import { Inner } from "../inner";
import { pageMetadata } from "../seo";
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(pages).map((slug) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const [title, , description] = pages[slug];
  return pageMetadata(`/${slug}/`, title, description);
}
export default async function Page({ params }: Props) {
  return <Inner slug={(await params).slug} />;
}
