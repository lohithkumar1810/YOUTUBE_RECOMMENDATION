import { useState } from "react";
import axios from "axios";
import "./App.css";
function App(){
    const[text,setText]=useState("Sancheeth Hegde");
    const[video,setVideo]=useState([]);

    const getVideos=async()=>{
        const res=await axios.post("https://youtube-recommendation-3.onrender.com/mood",
        {text:text});
        setVideo(res.data);
    };
    return(
        <div className="app">
            <h1>Mood Based Video Recomendation</h1>
            <input placeholder="How is your mood today?"
            onChange={(e)=>setText(e.target.value)} />

            <button onClick={getVideos}>Predict</button>
            <div className="video">
                {video.map(v=>(
                    <iframe width="640"
                    key={v.id.videoId}
                    height="360" 
                    src={`https://www.youtube.com/embed/${v.id.videoId}`}
                    title="video"
                     />

                 ))}
            </div>

        </div>
    )
}
export default App;
