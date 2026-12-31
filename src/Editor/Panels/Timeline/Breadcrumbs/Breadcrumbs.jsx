import { BreadcrumbsButton } from "./BreadcrumbsButton.jsx";

export function Breadcrumbs(props) {
    return (
        <div id="breadcrumbs_bar" >
            {props.project.focus.lineage.reverse().map(clip => (<BreadcrumbsButton key={clip.uuid} project={props.project} clip={clip} onProjectModified={props.onProjectModified} />))}
        </div>
    )
}