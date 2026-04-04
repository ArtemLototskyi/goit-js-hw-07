    const mainList = document.querySelector("#categories");
    const items = [...mainList.children];

    console.log(`Number of categories: ${items.length}`)

    items.forEach(item => {
        const title = item.querySelector("h2").textContent;
        const nestedList = item.querySelector("ul").children.length;
        console.log(`Category: ${title}`);
        console.log(`Elements: ${nestedList}`);
    });