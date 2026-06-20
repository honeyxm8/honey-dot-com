import "./owchallenges.css";
import challengesList from "./challengesList.json";
import Challenge from "./challenge";

const pageColors = {
    easy: "#76eb48f1",
    medium: "#f1e05a",
    hard: "#ff3b3b",
    impossible: "#9b59b6",
    puzzle: "#598dec",
}

function OWChallenges() {
    return (
        <>
            <div className="challenges_wrapper">
                <div className="challenges_container">
                        {/* Easy */}
                        <h1 style={{color: pageColors.easy}}>Easy - 3 Points</h1>
                        <hr style={{backgroundColor: pageColors.easy, color: pageColors.easy}} noshade />
                        {
                            challengesList.easy.map((challenge, _) => 
                                <Challenge 
                                    title={challenge.title}
                                    description={challenge.description}
                                    challengeIcon={challenge.challenge_icon}
                                    heroIcon={challenge.hero_icon}
                                    completed={challenge.completed}
                                    video={challenge.video}
                                />
                            )
                        }


                        {/* Medium */}
                        <h1 style={{color: pageColors.medium}}>Medium - 5 Points</h1>
                        <hr style={{backgroundColor: pageColors.medium, color: pageColors.medium}} noshade />
                        {
                            challengesList.medium.map((challenge, _) => 
                                <Challenge 
                                    title={challenge.title}
                                    description={challenge.description}
                                    challengeIcon={challenge.challenge_icon}
                                    heroIcon={challenge.hero_icon}
                                    completed={challenge.completed}
                                    video={challenge.video}
                                />
                            )
                        }


                        {/* Hard */}
                        <h1 style={{color: pageColors.hard}}>Hard - 10 Points</h1>
                        <hr style={{backgroundColor: pageColors.hard, color: pageColors.hard}} noshade />
                        {
                            challengesList.hard.map((challenge, _) => 
                                <Challenge 
                                    title={challenge.title}
                                    description={challenge.description}
                                    challengeIcon={challenge.challenge_icon}
                                    heroIcon={challenge.hero_icon}
                                    completed={challenge.completed}
                                    video={challenge.video}
                                />
                            )
                        }


                        {/* Impossible */}
                        <h1 style={{color: pageColors.impossible}}>Impossible - 50 Points</h1>
                        <hr style={{backgroundColor: pageColors.impossible, color: pageColors.impossible}} noshade />
                        {
                            challengesList.impossible.map((challenge, _) => 
                                <Challenge 
                                    title={challenge.title}
                                    description={challenge.description}
                                    challengeIcon={challenge.challenge_icon}
                                    heroIcon={challenge.hero_icon}
                                    completed={challenge.completed}
                                    video={challenge.video}
                                />
                            )
                        }


                        {/* Puzzle */}
                        <h1 style={{color: pageColors.puzzle}}>Puzzle - 20 Points</h1>
                        <hr style={{backgroundColor: pageColors.puzzle, color: pageColors.puzzle}} noshade />
                        {
                            challengesList.puzzle.map((challenge, _) => 
                                <Challenge 
                                    title={challenge.title}
                                    description={challenge.description}
                                    challengeIcon={challenge.challenge_icon}
                                    heroIcon={challenge.hero_icon}
                                    completed={challenge.completed}
                                    video={challenge.video}
                                />
                            )
                        }
                </div>
            </div>
        </>
    )
}

export default OWChallenges