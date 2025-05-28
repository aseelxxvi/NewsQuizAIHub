
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NewsSourceSelectorProps {
  selectedSource: string;
  onSourceChange: (source: string) => void;
}

const sources = [
  "bbc-news",
  "cnn",
  "reuters",
  "bloomberg",
  "the-verge"
];

const sourceDisplayNames: { [key: string]: string } = {
  "bbc-news": "BBC News",
  "cnn": "CNN",
  "reuters": "Reuters",
  "bloomberg": "Bloomberg",
  "the-verge": "The Verge"
};

const NewsSourceSelector = ({ selectedSource, onSourceChange }: NewsSourceSelectorProps) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {sources.map((source) => (
        <Button
          key={source}
          variant="outline"
          size="sm"
          onClick={() => onSourceChange(source)}
          className={cn(
            "transition-colors",
            selectedSource === source && "bg-primary text-primary-foreground"
          )}
        >
          {sourceDisplayNames[source]}
        </Button>
      ))}
    </div>
  );
};

export default NewsSourceSelector;
