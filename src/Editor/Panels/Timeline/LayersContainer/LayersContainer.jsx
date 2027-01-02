import { Layer } from "./Layer.jsx";

export function LayersContainer(props) {
    let styleVars = getComputedStyle(document.documentElement);

    return (
        <div id="layers_container"
          style={{
              width: `${styleVars.getPropertyValue("--LAYERS_CONTAINER_WIDTH")}px`,
              gap: styleVars.getPropertyValue("--GRID_DEFAULT_CELL_HEIGHT")
          }}
        >
            {props.timeline.layers.map(layer => (<Layer key={layer.uuid} wickLayer={layer} />))}
        </div>
    );
}