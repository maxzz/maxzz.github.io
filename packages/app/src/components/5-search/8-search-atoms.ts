import { atom, type PrimitiveAtom, type WritableAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { type ProjectType, type SectionType, sections } from "@maxzz/db-apps";
import { sectionOpenAtoms } from "@/store/store";

// Search text

const STORAGE_KEY = 'maxzz-io-01-search';

/** Persistent search text. `getOnInit` restores the filter before the first render, so there is no flash of unfiltered content. */
export const searchTextAtom = atomWithStorage<string>(STORAGE_KEY, '', undefined, { getOnInit: true });

export const clearSearchAtom = atom(
    null,
    (_get, set) => set(searchTextAtom, '')
);

// Filtering

const searchTermsAtom = atom<string[]>(
    (get) => get(searchTextAtom).toLowerCase().split(/\s+/).filter(Boolean)
);

const isSearchActiveAtom = atom<boolean>(
    (get) => get(searchTermsAtom).length > 0
);

/** Sections with matching projects only, or all sections when there is nothing to search for. */
export const filteredSectionsAtom = atom<SectionType[]>(
    (get) => {
        const terms = get(searchTermsAtom);
        if (!terms.length) {
            return sections;
        }
        return sections
            .map(
                (section) => ({
                    ...section,
                    projects: section.projects.filter(
                        (project) => isProjectMatching(project, terms)
                    ),
                })
            )
            .filter(
                (section) => section.projects.length > 0
            );
    }
);

/** Every term should be found in the project name, description, or stack. */
function isProjectMatching({ id, description, stack = [] }: ProjectType, terms: string[]): boolean {
    const text = [id, description, ...stack].join('\n').toLowerCase();
    return terms.every(
        (term) => text.includes(term)
    );
}

// Sections open state

/** Sections collapsed by the user during the current search. The inner atom is recreated, i.e. reset, when the search changes. */
const collapsedInSearchAtom = atom<PrimitiveAtom<Record<string, boolean>>>(
    (get) => {
        get(searchTermsAtom);
        return atom<Record<string, boolean>>({});
    }
);

type ToggleableAtom = WritableAtom<boolean, [], void>;

const visibleSectionOpenAtoms = new Map<string, ToggleableAtom>();

/**
 * Section open state that takes search into account; write to toggle it.
 * During search all sections are initially open to show matches, and the saved open state is left untouched.
 */
export function visibleSectionOpenAtom(name: string): ToggleableAtom {
    let rv = visibleSectionOpenAtoms.get(name);
    if (!rv) {
        rv = atom(
            (get) => get(isSearchActiveAtom)
                ? !get(get(collapsedInSearchAtom))[name]
                : get(sectionOpenAtoms(name)),
            (get, set) => {
                if (get(isSearchActiveAtom)) {
                    set(get(collapsedInSearchAtom), (prev) => ({ ...prev, [name]: !prev[name] }));
                } else {
                    set(sectionOpenAtoms(name), (prev) => !prev);
                }
            }
        );
        visibleSectionOpenAtoms.set(name, rv);
    }
    return rv;
}
