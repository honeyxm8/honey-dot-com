import "./dlgallery.css"

function DLGallery() {

    const imageNames = [
        "all_might.jpg",
        "brick_wall.jpg",
        "funny_cow_image.jpg",
        "knockdown.jpg",
        "no_maidens.jpg",
        "unbind_your_parry_key.jpg",
        "yippee.jpg"
    ]
    

    const handleImageClick = (imageUrl: string) => {
        navigator.clipboard.writeText(imageUrl)
    }

    return (
        <>
            <title>Gallery - honeyxm8</title>

            <div className="content-wrapper layout-center">
                <div className="v-container">

                    <h1 className="home-title">Deadlock Gallery</h1>
                    
                    <div className="gallery-grid">
                        {
                            imageNames.map((name, index) => {
                                const imageUrl = new URL(`./assets/${name}`, import.meta.url).href;

                                return (
                                    <img 
                                        key={index} 
                                        src={imageUrl}
                                        alt={name}
                                        onClick={() => handleImageClick(imageUrl)}
                                    />
                                )
                            })
                        }
                    </div>

                </div>
            </div>
        </>
    )
}

export default DLGallery