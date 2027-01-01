import { type KeyboardEvent, useRef } from "react";
import { useAtom, useSetAtom } from "jotai";
import { SearchIcon, XIcon } from "lucide-react";
import { classNames } from "@/utils";
import { searchTextAtom } from "@/store/store";
import { clearSearchAtom } from "./8-search-atoms";

export function SearchBar({ className }: { className?: string; }) {
    const [searchText, setSearchText] = useAtom(searchTextAtom);
    const clearSearch = useSetAtom(clearSearchAtom);
    const inputRef = useRef<HTMLInputElement>(null);

    function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Escape') {
            clearSearch();
        }
    }

    function onClear() {
        clearSearch();
        inputRef.current?.focus(); // The clear button is about to unmount, so keep focus inside the search bar.
    }

    return (
        <div className={classNames("relative text-primary-400", className)} role="search">
            <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 pointer-events-none" aria-hidden />

            <input
                ref={inputRef}
                className={inputClasses}
                type="text"
                role="searchbox"
                aria-label="Search projects"
                placeholder="Search projects"
                autoComplete="off"
                spellCheck={false}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                onKeyDown={onKeyDown}
            />

            {searchText && (
                <button className={clearClasses} type="button" title="Clear search" aria-label="Clear search" onClick={onClear}>
                    <XIcon className="size-4" aria-hidden />
                </button>
            )}
        </div>
    );
}

const inputClasses = "\
px-9 py-1.5 w-full text-sm \
text-primary-200 placeholder:text-primary-500 \
bg-primary-800/50 \
border border-primary-700 \
focus:border-primary-500 focus:ring-1 focus:ring-primary-500 \
rounded-lg";

const clearClasses = "\
absolute right-1.5 top-1/2 -translate-y-1/2 p-1 \
hover:text-primary-200 hover:bg-primary-700 \
focus-visible:outline-2 focus-visible:outline-primary-400 \
rounded-md";
