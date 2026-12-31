export default function Frame(props) {
    const styleVars = getComputedStyle(document.documentElement);

    return (
        <div id="frame"
            style={{
                width: props.wickFrame.length * parseInt(styleVars.getPropertyValue("--GRID_DEFAULT_CELL_WIDTH")) - 1,
                height: parseInt(styleVars.getPropertyValue("--GRID_DEFAULT_CELL_HEIGHT")) - 1
            }}
        />
    )
}