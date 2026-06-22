type ChallengeProps = {
    title: string,
    description: string,
    challengeIcon: string,
    heroIcon: string,
    completed: boolean,
    video: string,
}

function Challenge({title, description, challengeIcon, heroIcon, completed, video}: ChallengeProps) {
    const challengeSrc = challengeIcon && challengeIcon !== "none"
        ? new URL(`./assets/challenge_icon/${challengeIcon}`, import.meta.url).href
        : undefined;

    const heroSrc = heroIcon && heroIcon !== "none"
        ? new URL(`./assets/hero_icons/${heroIcon}`, import.meta.url).href
        : undefined;

    const videoSrc = heroIcon && heroIcon !== "none"
        ? new URL(`./assets/videos/${video}`, import.meta.url).href
        : undefined;


    return (
        <div className={"challenge" + (completed ? " completed" : "")}>
            {challengeSrc && <img className="challenge-icon" src={challengeSrc} alt={title + " challenge"} />}
            <div className="details">
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            {heroSrc && <img className="hero-icon" src={heroSrc} alt={title + " hero"} />}
            { completed && <video controls>
                <source src={videoSrc} />
            </video>}
        </div>
    )
}

export default Challenge