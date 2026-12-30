import { type ProjectType } from "./9-types";
import * as images from "../assets";

export const projectsWhatif: ProjectType[] = [
    {
        primary: 'whatif',
        id: "20250920-d3-hierarchical-edge-bundling",
        description: "CSS color names playground",
        urlGithub: "https://github.com/maxzz/20250920-d3-hierarchical-edge-bundling",
        urlDemo: "https://maxzz.github.io/20250920-d3-hierarchical-edge-bundling",
        urlPreview: images.hierarchicalEdge,
        localPath: "C:/y/w/2-web/0-stack/8-technologiy-tests/20250920-d3-hierarchical-edge-bundling",
        stack: ['react', 'd3'],
    },
    {
        primary: 'whatif',
        id: "whatjsx-1",
        description: "Converted to JSX format",
        urlGithub: "https://github.com/maxzz/whatjsx-1",
        urlDemo: "https://maxzz.github.io/whatjsx-1",
        urlPreview: images.whatjsx1,
        localPath: "C:/y/w/2-web/0-dp/utils/whatjsx-1",
        stack: ['react'],
    },
    {
        primary: 'whatif',
        id: "agent-skills",
        description: "Agent skills",
        urlGithub: "https://github.com/maxzz/agent-skills",
        urlDemo: "https://github.com/maxzz/agent-skills", // no demo
        urlPreview: images.npm25,
        localPath: "C:/y/w/2-web/6-utils/agent-skills",
        stack: ['ai', 'skills'],
    },
];
