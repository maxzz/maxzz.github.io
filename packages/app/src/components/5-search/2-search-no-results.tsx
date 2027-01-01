import { useAtomValue } from "jotai";
import { searchTextAtom } from "@/store/store";

export function SearchNoResults() {
    const searchText = useAtomValue(searchTextAtom);
    return (
        <div className="px-4 py-8 text-sm text-primary-400 text-center wrap-break-word" role="status">
            No projects match "{searchText.trim()}"
        </div>
    );
}
