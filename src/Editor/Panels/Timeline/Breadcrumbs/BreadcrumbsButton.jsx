import WickButton from 'Editor/Util/WickInput/WickButton/WickButton.jsx';

export function BreadcrumbsButton(props) {
    let styleVars = getComputedStyle(document.documentElement);

    let fill = undefined;
    let border = undefined;
    let borderWidth = undefined;

    if (props.project.focus === props.clip) {
        fill = styleVars.getPropertyValue("--BREADCRUMBS_ACTIVE_BUTTON_FILL_COLOR");
        border = styleVars.getPropertyValue("--BREADCRUMBS_ACTIVE_BORDER_COLOR");
        borderWidth = styleVars.getPropertyValue("--BREADCRUMBS_HIGHLIGHT_HEIGHT");
    }

    return (
        <WickButton className="breadcrumbs-button" onClick={() => {
            props.project.focus = props.clip;
            props.onProjectModified();
        }}
        style={{
            backgroundColor: fill,
            borderBottom: border,
            borderWidth: borderWidth,
            font: "14px Nunito Sans",
        }} >
            {props.clip.identifier || "Clip"}
        </WickButton>
    )
}