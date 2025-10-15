"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import Header from "../components/header";
import ScrollToTop from "../components/ScrollToTop";

// Dynamically import the grid component to reduce initial bundle size
const MCPServersGrid = dynamic(() => import("../components/MCPServersGrid"), {
  loading: () => <div className="text-center py-20">Loading servers...</div>,
});

interface Server {
  name: string;
  github_url: string;
  stars: number;
  language: string | null;
  license: string;
  description: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyFavourites, setShowOnlyFavourites] = useState(false);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [serverData, setServerData] = useState<Server[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data asynchronously
  useEffect(() => {
    const loadData = async () => {
      try {
        // Use dynamic import for JSON data
        const data = await import("../data/output-cleaned.json");
        setServerData(data.default);
      } catch (error) {
        console.error("Failed to load server data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Load favourites from localStorage
  useEffect(() => {
    const savedFavourites = localStorage.getItem("mcp-favourites");
    if (savedFavourites) {
      try {
        setFavourites(JSON.parse(savedFavourites));
      } catch (e) {
        console.error("Failed to parse favourites:", e);
      }
    }
  }, []);

  // Save favourites to localStorage
  useEffect(() => {
    if (favourites.length > 0) {
      localStorage.setItem("mcp-favourites", JSON.stringify(favourites));
    }
  }, [favourites]);

  const toggleFavourite = (serverName: string) => {
    setFavourites((prev) =>
      prev.includes(serverName)
        ? prev.filter((name) => name !== serverName)
        : [...prev, serverName]
    );
  };

  if (isLoading) {
    return (
      <div className="font-mono pt-32 md:pt-24 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Loading MCP Servers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-mono pt-32 md:pt-24">
      <Header
        servers={serverData}
        onSearch={setSearchQuery}
        showOnlyFavourites={showOnlyFavourites}
        onToggleFavourites={() => setShowOnlyFavourites(!showOnlyFavourites)}
        favouritesCount={favourites.length}
      />
      <MCPServersGrid
        servers={serverData}
        searchQuery={searchQuery}
        showOnlyFavourites={showOnlyFavourites}
        favourites={favourites}
        onToggleFavourite={toggleFavourite}
      />
      <ScrollToTop />
    </div>
  );
}
