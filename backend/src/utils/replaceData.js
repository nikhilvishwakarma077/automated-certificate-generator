export const replaceData = (template, data) => {
    let output = template;

    for (let key in data) {
        const value = data[key];
        const regex = new RegExp(`{{${key}}}`, "g");
        output = output.replace(regex, value);
    }

    return output;
};