import { useAtom, useAtomValue } from "jotai";
import { ShowType, uiOptionsAtoms } from "@/store/store";
import { type SectionType } from "@maxzz/db-apps";
import { filteredSectionsAtom, SearchNoResults, visibleSectionOpenAtom } from "../../5-search";
import { UIAccordion } from "@/components/ui/local-ui/ui-accordion";
import { UIArrow } from "@/components/ui/local-ui/ui-accordion-arrow";
import { Repos_AsGrid } from "./2-1-project-item-grid";
import { Repos_AsList } from "./2-2-project-item-list";
import { CubeAnimationDemo } from "../8-1-cube-animation";
import { TimelineExample } from "../8-2-demo-timeline/TimelineExample";

export function Section2_Main() {
    const filteredSections = useAtomValue(filteredSectionsAtom);
    return (<>
        {/* <CubeAnimationDemo />
        <TimelineExample /> */}

        {filteredSections.map(
            (section) => (
                <ReposGroup section={section} key={section.name} />
            )
        )}

        {!filteredSections.length && <SearchNoResults />}
    </>);
}

function ReposGroup({ section }: { section: SectionType; }) {
    const sectionOpen = useAtomValue(visibleSectionOpenAtom(section.name));
    const showType = useAtomValue(uiOptionsAtoms.showTypeAtom);
    return (
        <div className="px-4 w-full max-w-384 grid grid-rows-[auto_minmax(0,1fr)]">
            <GroupTitleButton section={section} />

            <UIAccordion open={sectionOpen}>
                {showType === ShowType.list
                    ? <Repos_AsList section={section} />
                    : <Repos_AsGrid section={section} />
                }
            </UIAccordion>
        </div>
    );
}

function GroupTitleButton({ section }: { section: SectionType; }) {
    const [sectionOpen, toggleSectionOpen] = useAtom(visibleSectionOpenAtom(section.name));
    return (
        <div className={buttonClasses} onClick={() => toggleSectionOpen()}>
            <div className="left-t w-max leading-5">
                {section.name}
            </div>

            <UIArrow className="mt-2 size-5" open={sectionOpen} />
        </div>
    );
}

const buttonClasses = "\
mb-2 px-3 py-2 max-w-min text-xl \
bg-primary-800/70 \
hover:bg-primary-700/50 \
border \
border-primary-400/50 \
rounded-lg \
shadow-sm \
shadow-primary-800 \
select-none cursor-pointer \
flex items-center";
