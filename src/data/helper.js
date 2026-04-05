export const make_fragments = (eng, hun) => {
    eng = eng.trim().replace(/([\n\u0002])/g, "");
    hun = hun.trim().replace(/([\n\u0002])/g, "");
    const fragments = [];
    const hunArr = hun.split("|");
    eng.split("|").forEach((frag, i) => {
        const engTagMatch = frag.match(/<([^>]+)>/);
        const hunTagMatch = hunArr[i].match(/<([^>]+)>/);
        const content = {
            eng: frag.trim(),
            hun: hunArr[i].trim()
        };

        if (engTagMatch) {
            content.engStyle = engTagMatch[1];
            content.eng = frag.replace(engTagMatch[0], "").trim();
        }

        if (hunTagMatch) {
            content.hunStyle = hunTagMatch[1];
            content.hun = hunArr[i].replace(hunTagMatch[0], "").trim();
        }

        if (hunArr[i].includes("/")) {
            content.break = true;
            content.hun = content.hun.replace("/", "");
        }
        fragments.push(content);
    });
    return fragments;
};