// Test script to verify URL parsing logic
const extractVideoSrc = (input) => {
    if (input.includes('<iframe')) {
        const srcMatch = input.match(/src="([^"]+)"/);
        return srcMatch ? srcMatch[1] : input;
    }
    return input.trim();
};

const getCleanPlayerUrl = (rawUrl) => {
    if (!rawUrl) return "";
    let url = rawUrl;
    if (url.includes("<iframe")) {
        const srcMatch = url.match(/src="([^"]+)"/);
        if (srcMatch && srcMatch[1]) url = srcMatch[1];
    }
    return url;
};

// Test Cases provided by user implicitly or typical scenarios
const testCases = [
    { name: "Standard Watch", input: "https://www.youtube.com/watch?v=R9I85RhI7Cg" },
    { name: "Short Share", input: "https://youtu.be/R9I85RhI7Cg?si=ZAxpNxvPLvytI5sr" },
    { name: "Embed Code", input: '<iframe width="560" height="315" src="https://www.youtube.com/embed/R9I85RhI7Cg?si=ZAxpNxvPLvytI5sr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' }
];

console.log("--- URL PARSING TEST RESULTS ---");
testCases.forEach(test => {
    console.log(`\nTest Case: ${test.name}`);
    console.log(`Input: ${test.input.substring(0, 50)}...`);

    // Simulating CreateCoursePage logic
    const savedUrl = extractVideoSrc(test.input);
    console.log(`Saved to DB: ${savedUrl}`);

    // Simulating CoursePlayerPage logic
    const playerUrl = getCleanPlayerUrl(savedUrl);
    console.log(`Fed to ReactPlayer: ${playerUrl}`);
});
