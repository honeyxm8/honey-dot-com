import "./home.css"

function Home() {
    return (
        <>
            <p className="minny_min">Min</p>

            <div className="content-wrapper">

                <div className="content-container">
                    <h1 className="title">Welcome to honeyxm8.com</h1>
                    <p>
                        This isn't anything special and will proabbly get replaced when I actually find something to do with this place.
                    </p>

                    <p>
                        {"Anyway, did you know I have a "}
                        <a href="https://youtube.com/@honeyxm8" className="youtube-link">YouTube</a>
                        {" and a "}
                        <a href="https://twitch.tv/honeyxm8" className="twitch-link">Twitch</a> 
                        {" Channel? "}
                    </p>
                </div>
            </div>
        </>
    )
}

export default Home