import { IconHeart, IconSearch } from "@tabler/icons-react";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { ConnectIcon } from "./ui/connect";
import { ThemeToggle } from "./themeToggle";

function Header({
  servers,
  onSearch,
  showOnlyFavourites,
  onToggleFavourites,
  favouritesCount,
}: {
  servers: any;
  onSearch?: (query: string) => void;
  showOnlyFavourites?: boolean;
  onToggleFavourites?: () => void;
  favouritesCount?: number;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Debounce search query to avoid excessive filtering
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 150); // 150ms debounce delay

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Call onSearch when debounced query changes
  useEffect(() => {
    if (debouncedQuery !== undefined) {
      onSearch?.(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  // Keyboard shortcut to focus search (Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[rgb(var(--card-bg))]/65 backdrop-blur-lg px-4 sm:px-8 py-4">
      {/* Mobile Layout */}
      <div className="md:hidden">
        {/* Top Row - Branding and Actions */}
        <div className="flex items-center justify-between mb-4">
          {/* Branding */}
          <div className="flex items-center bg-[rgb(var(--avatar-bg))] rounded-[3px] px-4 py-2 gap-2">
            <ConnectIcon
              className="text-[rgb(var(--text-primary))]"
              size={22}
            />
          </div>

          {/* Theme Toggle & Favourites */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <div className="bg-[rgb(var(--avatar-bg))] rounded-[3px] p-1">
              <ThemeToggle />
            </div>

            {/* Favourites */}
            <div
              className="flex items-center cursor-pointer bg-[rgb(var(--avatar-bg))] rounded-[3px] p-3"
              onClick={onToggleFavourites}
            >
              <IconHeart
                size={24}
                className={`${
                  favouritesCount && favouritesCount > 0
                    ? "fill-red-400 text-red-400"
                    : "text-[rgb(var(--icon-default))]"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row - Search */}
        <div className="w-full bg-[rgb(var(--avatar-bg))] rounded-[3px]">
          <div className="flex items-center">
            <IconSearch
              size={28}
              className="text-[rgb(var(--text-muted))] ml-4"
            />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search servers"
              value={searchQuery}
              onChange={handleSearch}
              className="w-full py-3 px-3 bg-transparent text-[rgb(var(--text-primary))] placeholder-[rgb(var(--text-muted))] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left corner - Branding */}
          <div className="flex items-center bg-[rgb(var(--avatar-bg))] rounded-[3px] px-4 py-2">
            <ConnectIcon
              className="text-[rgb(var(--text-primary))]"
              size={22}
            />
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md bg-[rgb(var(--avatar-bg))] rounded-[3px]">
            <div className="flex items-center">
              <IconSearch
                size={28}
                className="text-[rgb(var(--text-muted))] mx-4"
              />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search servers..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full py-3 bg-transparent text-[rgb(var(--text-primary))] placeholder-[rgb(var(--text-muted))] focus:outline-none"
              />
              <div className="text-[rgb(var(--text-muted))] text-xs bg-[rgb(var(--card-bg))] rounded-full px-2 py-1 mx-4">
                <p>CTRL+K</p>
              </div>
            </div>
          </div>

          {/* Right side - Theme Toggle & Favourites */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <div className="bg-[rgb(var(--avatar-bg))] rounded-[3px] px-1 py-1">
              <ThemeToggle />
            </div>

            {/* Favourites */}
            <div
              className="flex items-center cursor-pointer bg-[rgb(var(--avatar-bg))] rounded-[3px] px-4 py-2 gap-2"
              onClick={onToggleFavourites}
            >
              <button className="py-1 rounded-full cursor-pointer flex items-center gap-2">
                <IconHeart
                  size={24}
                  className={`h-6 w-6 ${
                    favouritesCount && favouritesCount > 0
                      ? "fill-red-400 text-red-400"
                      : "text-[rgb(var(--icon-default))]"
                  }`}
                />
              </button>
              <p className="text-[rgb(var(--text-primary))] text-normal">
                {favouritesCount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
