import { LayerButton } from "./LayerButton.jsx";

export function Layer(props){
    let styleVars = getComputedStyle(document.documentElement);

    return(
        <div id="layer"
          style={{
            width: parseInt(styleVars.getPropertyValue("--LAYERS_CONTAINER_WIDTH")) - parseInt(styleVars.getPropertyValue("--LAYER_LABEL_MARGIN_SIDES")) * 2,
            height: parseInt(styleVars.getPropertyValue("--GRID_DEFAULT_CELL_HEIGHT")) - parseInt(styleVars.getPropertyValue("--LAYER_LABEL_MARGIN_TOP_BOTTOM")) * 2
          }}
        >
          <LayerButton key="hide" type="hide" layer={props.wickLayer} />
          <LayerButton key="lock" type="lock" layer={props.wickLayer} />
          <div id="layer-label" >
            {props.wickLayer.identifier || "Layer"}
          </div>
        </div>
    )
}