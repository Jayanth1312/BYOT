"use client";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import ServerCard from "./card";

interface Server {
  name: string;
  github_url: string;
  stars: number;
  language: string | null;
  license: string;
  description: string;
}

interface MCPServersGridProps {
  servers: Server[];
  searchQuery: string;
  showOnlyFavourites: boolean;
  favourites: string[];
  onToggleFavourite: (serverName: string) => void;
}

const ITEMS_PER_PAGE = 50;

export default function MCPServersGrid({
  servers,
  searchQuery,
  showOnlyFavourites,
  favourites,
  onToggleFavourite,
}: MCPServersGridProps) {
  const [displayedItems, setDisplayedItems] = useState(ITEMS_PER_PAGE);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Filter servers with useMemo for performance
  const filteredServers = useMemo(() => {
    let filtered = servers;

    // Apply favourites filter
    if (showOnlyFavourites) {
      filtered = filtered.filter((server) => favourites.includes(server.name));
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (server) =>
          server.name.toLowerCase().includes(query) ||
          server.description?.toLowerCase().includes(query) ||
          server.language?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [servers, searchQuery, showOnlyFavourites, favourites]);

  // Get only the items to display
  const visibleServers = useMemo(() => {
    return filteredServers.slice(0, displayedItems);
  }, [filteredServers, displayedItems]);

  // Reset displayed items when filters change
  useEffect(() => {
    setDisplayedItems(ITEMS_PER_PAGE);
  }, [searchQuery, showOnlyFavourites]);

  // Set up intersection observer for infinite scroll
  const loadMore = useCallback(() => {
    if (displayedItems < filteredServers.length) {
      setDisplayedItems((prev) =>
        Math.min(prev + ITEMS_PER_PAGE, filteredServers.length)
      );
    }
  }, [displayedItems, filteredServers.length]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [loadMore]);

  if (filteredServers.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-[rgb(var(--text-muted))] text-lg">
          {showOnlyFavourites
            ? "No favourites yet. Click the heart icon on any server to add it to your favourites."
            : "No servers found matching your search."}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleServers.map((server) => (
          <ServerCard
            key={server.name}
            data={server}
            isFavourite={favourites.includes(server.name)}
            onToggleFavourite={() => onToggleFavourite(server.name)}
          />
        ))}
      </div>

      {/* Load more trigger */}
      {displayedItems < filteredServers.length && (
        <div ref={loadMoreRef} className="py-8 text-center">
          <div className="inline-block animate-pulse">
            Loading more servers...
          </div>
        </div>
      )}

      {/* Results counter */}
      <div className="text-center mt-8 text-[rgb(var(--text-muted))] text-sm">
        Showing {visibleServers.length} of {filteredServers.length} servers
      </div>
    </div>
  );
}
