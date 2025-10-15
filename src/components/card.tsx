import { IconStarFilled } from "@tabler/icons-react";
import { LinkIcon } from "./ui/link";
import { HeartIcon } from "./ui/heart";

const ServerCard = ({
  data,
  isFavourite,
  onToggleFavourite,
}: {
  data: any;
  isFavourite?: boolean;
  onToggleFavourite?: () => void;
}) => {
  const handleGithubClick = () => {
    window.open(data.github_url, "_blank", "noopener,noreferrer");
  };

  const getInitials = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };

  const truncateDescription = (text: string, maxLength = 120) => {
    if (!text) return "No description available";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const getLanguageColor = (language: string) => {
    const languageColors: { [key: string]: string } = {
      TypeScript: "bg-[#377cc8]",
      JavaScript: "bg-yellow-400",
      Python: "bg-[#346c9c]",
      Java: "bg-orange-600",
      Go: "bg-cyan-500",
      Rust: "bg-orange-500",
      Ruby: "bg-red-600",
      PHP: "bg-[#7b7fb5]",
      C: "bg-gray-500",
      "C++": "bg-pink-500",
      "C#": "bg-green-600",
      Swift: "bg-orange-400",
      Kotlin: "bg-purple-500",
      Dart: "bg-blue-400",
      Shell: "bg-green-500",
      HTML: "bg-orange-600",
      CSS: "bg-blue-500",
      Vue: "bg-green-500",
      Svelte: "bg-orange-500",
      Clojure: "bg-green-600",
      Elixir: "bg-purple-500",
      Erlang: "bg-red-500",
      Haskell: "bg-purple-600",
      Scala: "bg-red-600",
      Lua: "bg-blue-700",
      Perl: "bg-blue-500",
      R: "bg-blue-400",
      Julia: "bg-purple-700",
      Nim: "bg-yellow-500",
      Crystal: "bg-black",
      Zig: "bg-orange-400",
      Elm: "bg-blue-500",
      F: "bg-blue-600",
      OCaml: "bg-orange-500",
      Racket: "bg-red-500",
      Scheme: "bg-red-600",
      Groovy: "bg-cyan-600",
      Objective: "bg-blue-500",
      MATLAB: "bg-orange-500",
      Assembly: "bg-red-700",
      Solidity: "bg-gray-600",
      "Jupyter Notebook": "bg-orange-400",
    };
    return languageColors[language] || "bg-neutral-500";
  };

  return (
    <div className="relative overflow-hidden rounded-[3px] [mask-image:radial-gradient(white,white)] before:absolute before:inset-0 before:rounded-[3px] before:border before:border-[rgb(var(--card-border))] before:pointer-events-none">
      <div className="bg-[rgb(var(--card-bg))] p-6 w-full h-[260px] flex flex-col transition-colors">
        <div className="flex items-center gap-4 mb-4">
          {/* Avatar */}
          <div className="w-10 h-10 bg-[rgb(var(--avatar-bg))] rounded-[1px] flex items-center justify-center flex-shrink-0">
            <span className="text-[rgb(var(--text-primary))] font-mono text-sm font-semibold">
              {getInitials(data.name)}
            </span>
          </div>

          {/* Title */}
          <div className="flex-1 min-w-0">
            <h3 className="text-[rgb(var(--text-primary))] font-normal font-mono text-lg leading-tight truncate">
              {data.name}
            </h3>
          </div>

          {/* Actions (icons) */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={onToggleFavourite}
              className="p-2 transition-colors flex items-center justify-center"
              aria-label="Add to favorites"
            >
              <HeartIcon
                size={22}
                className={`${
                  isFavourite
                    ? "fill-red-400 text-red-400 cursor-pointer"
                    : "text-[rgb(var(--icon-default))] hover:text-red-400 cursor-pointer"
                } transition-colors`}
              />
            </button>
            <button
              onClick={handleGithubClick}
              className="p-2 transition-colors flex items-center justify-center"
              aria-label="Open GitHub repository"
            >
              <LinkIcon
                size={20}
                className="text-[rgb(var(--icon-default))] hover:text-[rgb(var(--icon-hover))] transition-colors cursor-pointer"
              />
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 mb-4">
          <p className="text-[rgb(var(--text-muted))] text-sm leading-relaxed">
            {truncateDescription(data.description)}
          </p>
        </div>

        {/* Metadata Section */}
        <div className="flex justify-between items-center gap-4 text-sm flex-wrap border-t border-[rgb(var(--card-border))] -mx-6 px-6 pt-4 mt-0">
          <div className="flex items-center gap-3 text-[rgb(var(--text-muted))] justify-between">
            {data.language && (
              <span className="flex items-center gap-1.5 text-[rgb(var(--text-muted))]">
                <span
                  className={`w-2.5 h-2.5 ${getLanguageColor(
                    data.language
                  )} rounded-full`}
                ></span>
                <span className="font-medium">{data.language}</span>
              </span>
            )}
            {data.stars !== undefined && data.stars !== null && (
              <div className="flex items-center gap-1.5 text-[rgb(var(--text-muted))]">
                <IconStarFilled size={16} className="text-yellow-500" />
                <span className="font-medium">
                  {data.stars.toLocaleString()}
                </span>
              </div>
            )}
          </div>
          {data.license && (
            <span className="text-[rgb(var(--text-muted))] truncate text-sm">
              {data.license}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServerCard;
