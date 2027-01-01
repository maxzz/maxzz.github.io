import { ProjectStack } from "./5-project-stack-icons";
import { Project_3_Buttons } from "./3-project-3-buttons";
import { PrivateRepoMarker, RepoNameList } from "./8-shared-ui";
import { type ProjectType, type SectionType } from "@maxzz/db-apps";

export function Repos_AsList({ section }: { section: SectionType; }) {
    return (
        <div className="columns-1 md:columns-2 xl:columns-3 2xl:columns-4">
            {section.projects.map(
                (project, idx) => (
                    <Item project={project} key={`${project.id}-${idx}`} />
                )
            )}
        </div>
    );
}

function Item({ project }: { project: ProjectType; }) {
    const { id, private: isPrivate, stack } = project;
    return (
        <section className="text-sm flex items-center gap-x-2">
            <Project_3_Buttons className="" project={project} inListItem={true} />
            <RepoNameList className="" name={id} />
            {isPrivate && <PrivateRepoMarker />}
            <ProjectStack className="text-[.6rem] text-sky-700 flex" stack={stack} />
        </section>
    );
}
