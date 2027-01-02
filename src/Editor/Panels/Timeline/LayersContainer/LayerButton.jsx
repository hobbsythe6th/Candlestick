import { useState } from 'react';

import WickInput from 'Editor/Util/WickInput/WickInput.jsx';
import ToolIcon from "Editor/Util/ToolIcon/ToolIcon.jsx";

export function LayerButton(props) {
    if (["hide", "lock"].indexOf(props.type) === -1) { console.error("LayerButton.jsx - invalid button type") }

    let toggled = false;
    let toggle = () => { };

    if (props.type === "hide") {
        [toggled, toggle] = useState(props.layer.hidden);
    }
    else if (props.type === "lock") {
        [toggled, toggle] = useState(props.layer.locked);
    }

    let handleClick = () => {
        toggle(!toggled);

        if (props.type === "hide") {
            props.layer.hidden = !props.layer.hidden;
        }
        else if (props.type === "lock") {
            props.layer.locked = !props.layer.locked;
        }
    }
    //TODO: icons

    let tooltip = "";
    let icon = "";

    if (props.type === "hide") {
        if (toggled) {
            tooltip = "Show Layer";
            icon = "hidden";
        }
        else {
            tooltip = "Hide Layer";
            icon = "shown";
        }
    }
    else if (props.type === "lock") {
        if (toggled) {
            tooltip = "Unlock Layer";
            icon = "lock";
        }
        else {
            tooltip = "Lock Layer";
            icon = "unlock";
        }
    }

    return (
        <WickInput
            tooltip={tooltip}
            tooltipID={"layer-button-" + props.type}
            onClick={handleClick}
            //buttonProps={}
            className="layer-button"
            type="button"
            useClickEvent={false}
            onTouch={handleClick}>
                <ToolIcon name={icon} className="layer-btn" />
        </WickInput>
    )
}