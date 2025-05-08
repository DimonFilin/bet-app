const getGameImage = async (slug, gameImagesCache, defaultGameImage, setGameImagesCache) => {
    if (gameImagesCache[slug] && gameImagesCache[slug] !== defaultGameImage) {
         return gameImagesCache[slug];
     }

     try {
         const imageUrl = `https://dimaf.edu.andarrr.co.uk/api/upload/${slug.toLowerCase().trim()}.webp`;
         const response = await fetch(imageUrl);
         
         if (response.ok) {
             const contentType = response.headers.get('content-type');
             if (contentType && contentType.includes('image')) {
                 setGameImagesCache(prev => ({
                     ...prev,
                     [slug]: imageUrl
                 }));
                 return imageUrl;
             } else {
                 setGameImagesCache(prev => ({
                     ...prev,
                     [slug]: defaultGameImage
                 }));
                 return defaultGameImage;
             }
         } else {
             setGameImagesCache(prev => ({
                 ...prev,
                 [slug]: defaultGameImage
             }));
             return defaultGameImage;
         }
     } catch (error) {
         console.error(`Error loading image for ${slug}:`, error);
         setGameImagesCache(prev => ({
             ...prev,
             [slug]: defaultGameImage
         }));
         return defaultGameImage;
     }
 };

export default getGameImage;