import Frame from "./Frame.jsx";

export default function FramesContainer(props) {
    return(<div id="frames_container">
        {props.timeline.frames.map(frame => (<Frame key={frame.uuid} wickFrame={frame}/>))}
    </div>)
}