import "./dlgallery.css"

function DLGallery() {

    const imageNames = [
        "funny_cow_image.jpg",
        "knockdown.webp",
        "unbind_your_parry_key.jpg"
    ]
    

    const handleImageClick = (imageUrl: String) => {
        // Get the absolute URL (or relative, depending on what you prefer)
        const fullUrl = window.location.origin + imageUrl

        navigator.clipboard.writeText(fullUrl)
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