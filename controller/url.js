const {nanoid} = require("nanoid");
const URL = require("../models/url");


async function handleGeneratenewShortUrl(req , res) {
     
     const body = req.body;
     if(!body.url){
        return res.status(400).json({error : 'url is required'});
     }
     const shortId = nanoid(8);

    await URL.create({
      shortId : shortId,
      redirectUrl : body.url,
      visitHistory : [],
    })
    
    return res.json({Id : shortId});
}

async function handleredirectURL(req ,res) {
    const shortId = req.params.shortId;
  
   const entry = await URL.findOneAndUpdate(  //as URL is a model and model gives acces to talk to database 
    {
      shortId
    }, {
      $push : {
      visitHistory : {
          timestamp : Date.now()
      },

    },
  }
   );
   return res.redirect(entry.redirectUrl);
}
async function hanldeGetAnalytics(req , res) {
   const shortId = req.params.shortId;
   const result = await URL.findOne({shortId});
   return res.json({totalClicks : result.visitHistory.length ,
    analytics : result.visitHistory,
   });
}


module.exports = {
    handleGeneratenewShortUrl,handleredirectURL,hanldeGetAnalytics,
}