import express from "express";

const app = express();
app.use(express.json());
function analyzeURL(url) {
    let score = 0;
    const reasons = [];

    if (!url.startsWith("https://")) {
        score += 2;
        reasons.push("No HTTPS");
    }

    if (/\d+\.\d+\.\d+\.\d+/.test(url)) {
        score += 3;
        reasons.push("Uses IP address instead of domain");
    }

    if (url.length > 75) {
        score += 1;
        reasons.push("Very long URL");
    }

    if (/(login|verify|update|secure)/i.test(url)) {
        score += 2;
        reasons.push("Suspicious keywords");
    }

    return {
        risk:
            score >= 5 ? "HIGH" :
                score >= 3 ? "MEDIUM" :
                    "LOW",
        score,
        reasons
    };
}
app.post("/analyze", (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: "URL required" });
    }

    const result = analyzeURL(url);
    res.json(result);
});
app.listen(3000, () => {
    console.log("Phishing detector running on port 3000");
});
