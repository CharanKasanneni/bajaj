const express = require("express");
const app = express();

app.use(express.json());

app.post("/bfhl", (req, res) => {
    const data = req.body.data;
    let sum = 0;
    let alpha = [];
    let special = [];
    let concatenated = "";

    data.forEach((str) => {
        if (/^\d+$/.test(str)) {
            sum += parseInt(str, 10);
        } else if (/^[a-zA-Z]$/.test(str)) {
            let upperStr = str.toUpperCase();
            alpha.push(upperStr);
            concatenated += upperStr;
        } else {
            special.push(str);
        }
    });

    let reversedConcat = concatenated.split('').reverse().join('');

    let obj = {
        "is_success": true,
        "user_id": "abcd1234",
        "email": "john123@gmail.com",
        "roll": "22BAI1342",
        "alphabets": alpha,
        "special_characters": special,
        "sum": sum.toString(),
        "concat_string": reversedConcat
    };

    res.json(obj);
});

app.listen(8000, () => {
    console.log("listening to port 8000");
});