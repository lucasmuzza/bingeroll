
async function includeComponent(containerId, filePath) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error(`Erro ao carregar: ${filePath}`);

        const text = await response.text();

        document.getElementById(containerId).innerHTML = text;
    } catch (error) {
        console.error("Erro ao carregar componente:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    includeComponent("sidebar-container", "./Common/side-bar.html");
    includeComponent("searchbar-container", "./Common/search-bar.html");
});