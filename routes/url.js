const express = require("express");
const {handleGeneratenewShortUrl,handleredirectURL, hanldeGetAnalytics} = require("../controller/url");
const router = express();


router.post("/", handleGeneratenewShortUrl);
router.get("/:shortId" , handleredirectURL );
router.get("/analytics/:shortId" , hanldeGetAnalytics);
module.exports = router;