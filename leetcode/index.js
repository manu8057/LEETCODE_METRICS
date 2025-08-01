document.querySelector("button").addEventListener("click", function () {
    const username = document.querySelector("input").value.trim();
    if (!username) {
        alert("Please enter a username");
        return;
    }

    fetch(`https://leetcode-stats-api.herokuapp.com/${username}`)
        .then(res => res.json())
        .then(data => {
            if (data.status === "error" || data.totalSolved === undefined) {
                alert("User not found or API error!");
                return;
            }

            // Username in heading
            document.querySelector("h1").textContent = `LEETCODEMETRIC - ${username}`;

            // Calculate percentages
            const easyPercent = ((data.easySolved / data.totalEasy) * 100).toFixed(1);
            const mediumPercent = ((data.mediumSolved / data.totalMedium) * 100).toFixed(1);
            const hardPercent = ((data.hardSolved / data.totalHard) * 100).toFixed(1);

            // Update Easy Circle
            document.querySelector(".easy").innerHTML = `
                <h2>Easy</h2>
                <p>${data.easySolved} / ${data.totalEasy}</p>
                <p>${easyPercent}%</p>
            `;

            // Update Medium Circle
            document.querySelector(".medium").innerHTML = `
                <h2>Medium</h2>
                <p>${data.mediumSolved} / ${data.totalMedium}</p>
                <p>${mediumPercent}%</p>
            `;

            // Update Hard Circle
            document.querySelector(".hard").innerHTML = `
                <h2>Hard</h2>
                <p>${data.hardSolved} / ${data.totalHard}</p>
                <p>${hardPercent}%</p>
            `;

            // Update card 1: Total Solved
            const cards = document.querySelectorAll(".card");
            cards[0].innerHTML = `
                <h3>Total Solved</h3>
                <p>${data.totalSolved} problems</p>
            `;

            // Update card 2: Ranking
            cards[1].innerHTML = `
                <h3>Ranking</h3>
                <p>#${data.ranking}</p>
            `;
        })
        .catch(err => {
            alert("Something went wrong while fetching data.");
            console.error(err);
        });
});
