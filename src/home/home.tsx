import "./home.css"

function Home() {
    return (
        <>
            <title>Home - honeyxm8</title>
            <p className="minny-min">Min</p>

            <div className="content-wrapper layout-center">
                <div className="home-container">

                    <h1 className="home-title">Welcome to honeyxm8.com</h1>

                    <div className="home-body">
                        <p>
                            This isn't anything special and will probably get replaced when I actually find something to do with this place.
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
            </div>
        </>
    )
}

export default Home