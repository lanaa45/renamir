
import { educationContent } from "@/lib/articles";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Tag } from "lucide-react";

export async function generateStaticParams() {
  return educationContent.map((article) => ({
    slug: article.slug,
  }));
}

const SimpleMarkdown: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.trim().split('\n');
  const listItems: string[] = [];

  const renderLine = (line: string, index: number) => {
    line = line.trim();
    if (line.startsWith("### ")) {
      return <h3 key={index} className="font-bold font-headline text-2xl mt-8 mb-4">{line.substring(4)}</h3>;
    }
    if (line.startsWith("#### ")) {
      return <h4 key={index} className="font-semibold font-headline text-xl mt-6 mb-3">{line.substring(5)}</h4>;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
       listItems.push(line.substring(2));
       if (index === lines.length - 1 || (!lines[index+1].startsWith("- ") && !lines[index+1].startsWith("* "))) {
          const currentList = [...listItems];
          listItems.length = 0;
          return <ul key={`ul-${index}`} className="list-disc pl-5 space-y-2 my-4">
            {currentList.map((item, itemIndex) => {
              const boldRegex = /\*\*(.*?)\*\*/g;
              const parts = item.split(boldRegex);
              return (
                <li key={itemIndex}>
                  {parts.map((part, i) => (i % 2 === 1) ? <strong key={i}>{part}</strong> : part)}
                </li>
              )
            })}
          </ul>
       }
       return null;
    }
    if (line === '') {
        return <div key={index} className="h-4"></div>;
    }

    const boldRegex = /\*\*(.*?)\*\*/g;
    const italicRegex = /\*(.*?)\*/g;

    const renderSegment = (segment: string, key: number) => {
      const boldParts = segment.split(boldRegex);
      if (boldParts.length > 1) {
        return boldParts.map((part, i) =>
          i % 2 === 1 ? <strong key={i}>{part}</strong> : part
        );
      }
      return segment;
    };

    const parts = line.split(italicRegex);
    return (
      <p key={index}>
        {parts.map((part, i) => (
            i % 2 === 1 ? <em key={i}>{part}</em> : renderSegment(part, i)
        ))}
      </p>
    );
  };

  return (
    <div className="prose prose-lg dark:prose-invert max-w-full prose-headings:font-headline prose-p:leading-relaxed prose-li:my-1">
      {lines.map(renderLine)}
    </div>
  );
};


export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = educationContent.find((p) => p.slug === params.slug);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find((p) => p.id === article.image_id);

  return (
    <div className="animate-fade-in-up">
      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
           <div className="relative h-80 md:h-[450px] w-full rounded-2xl overflow-hidden shadow-lg mb-8">
            {image && (
              <Image
                src={image.imageUrl}
                alt={article.title}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
          </div>
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
                {article.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight mb-4">
              {article.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
              {article.description}
            </p>
          </div>
        </header>

        <Card>
            <CardContent className="p-6 md:p-8 lg:p-10">
                 <SimpleMarkdown content={article.content} />
            </CardContent>
        </Card>
      </article>
    </div>
  );
}
