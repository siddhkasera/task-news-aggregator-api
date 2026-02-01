const axios = require('axios');
const User = require("../models/User");


const NEWS_API_KEY = "1dde3f74084778bca9cc94d211a5908e";
const NEWS_API_BASE_URL = "https://gnews.io/api/v4/search";

const getNews = async (req, res) =>{

    try {
        const user = req.user;
        const preferences = user.preferences || [];

        if(preferences.length ===0){
            return res.status(200).json({news: []});
        }

        const allNews = [];

        for(const category of preferences){

            try{
                const response = await axios.get(NEWS_API_BASE_URL, {
                    params: {
                        q: category,
                        apikey: NEWS_API_KEY,
                        lang: 'en',
                        max: 5,
                        sortBy: 'publishedAt'
                    },
                    timeout: 5000

                });

                if(response.data && response.data.articles){
                    const articles = response.data.articles.map(article => ({
                        title: article.title,
                        description: article.description,
                        url: article.url,
                        image: article.image,
                        publishedAt: article.publishedAt,
                        source: article.source.name || 'Unknown',
                        category: category,
                    }))
                    allNews.push(...articles);
                }
            }
            catch(error){
                console.error(`Error fetching news for category "${category}":`,categoryError.message);
            }

        }    

        res.status(200).json({
            news: allNews
        });
} catch(error){
    console.error('Error fetching news:', error);
    res.status(500).json({error: 'Failed to fetch news articles',
    message: error.message
});
    }
};

module.exports = {
    getNews
};
