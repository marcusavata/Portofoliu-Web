document.addEventListener("DOMContentLoaded", () => {
    const GITHUB_USERNAME = "marcusavata"; 
    const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

    let allProjects = []; 
    let filteredProjects = []; 
    let displayedCount = 0;
    const ITEMS_PER_PAGE = 6;
    let currentLangFilter = "all";

    const projectsGrid = document.getElementById("projects-grid");
    const loadingState = document.getElementById("loading-state");
    const errorState = document.getElementById("error-state");
    const btnLoadMore = document.getElementById("btn-load-more");
    const searchInput = document.getElementById("search-input");
    const filterButtons = document.querySelectorAll(".filter-btn");

    async function initPortfolio() {
        try {
            if (errorState) errorState.style.display = "none";
            if (loadingState) loadingState.style.display = "block";

            const response = await fetch(API_URL);
            if (!response.ok) throw new Error(`Eroare HTTP: ${response.status}`);

            const githubData = await response.json();
            
            // Elimină fork-urile
            allProjects = githubData.filter(repo => repo.fork === false);

            if (allProjects.length < 5) {
                await loadFallbackData();
            }

            filteredProjects = [...allProjects]; 

            if (loadingState) loadingState.style.display = "none";
            renderNextBatch(true); 

        } catch (error) {
            console.error("Eroare la preluarea din API, trecem pe local:", error);
            if (errorState) errorState.style.display = "block";
            if (loadingState) loadingState.style.display = "none";
            
            if (allProjects.length === 0) {
                await loadFallbackData();
                filteredProjects = [...allProjects];
            }
            renderNextBatch(true);
        }
    }

    async function loadFallbackData() {
        try {
            const localResponse = await fetch("fallback-projects.json");
            if (localResponse.ok) {
                const localData = await localResponse.json();
                const existingNames = new Set(allProjects.map(p => p.name));
                
                localData.forEach(project => {
                    if (!existingNames.has(project.name) && project.fork !== true) {
                        allProjects.push(project);
                    }
                });
            }
        } catch (jsonError) {
            console.error("Eroare Fallback JSON:", jsonError);
        }
    }

    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase();
        
        filteredProjects = allProjects.filter(proj => {
            const nameMatch = proj.name.toLowerCase().includes(searchTerm);
            const descMatch = proj.description ? proj.description.toLowerCase().includes(searchTerm) : false;
            const textMatch = nameMatch || descMatch;
            
            const langMatch = currentLangFilter === "all" || (proj.language && proj.language === currentLangFilter);
            
            return textMatch && langMatch;
        });

        renderNextBatch(true);
    }

    function renderNextBatch(reset = false) {
        if (!projectsGrid) return;
        
        if (reset) {
            displayedCount = 0;
            projectsGrid.innerHTML = "";
        }

        const nextBatch = filteredProjects.slice(displayedCount, displayedCount + ITEMS_PER_PAGE);
        
        if (nextBatch.length === 0 && displayedCount === 0) {
            projectsGrid.innerHTML = "<p class='center-box' style='grid-column: 1 / -1;'>Nu s-a găsit niciun proiect care să corespundă criteriilor.</p>";
            if (btnLoadMore) btnLoadMore.style.display = "none";
            return;
        }

        nextBatch.forEach(proj => {
            const card = document.createElement("div");
            card.className = "project-card";
            
            const repoName = proj.name;
            const repoDesc = proj.description ? proj.description : "Fără descriere disponibilă.";
            const repoLang = proj.language ? proj.language : "Nespecificat"; 
            const stars = proj.stargazers_count || 0;
            const forks = proj.forks_count || 0;
            const url = proj.html_url || "#";

            card.innerHTML = `
                <h3>${repoName}</h3>
                <p>${repoDesc}</p>
                <div class="card-meta">
                    <span>💻 <strong>${repoLang}</strong></span>
                    <span>⭐ ${stars}</span>
                    <span>🍴 ${forks}</span>
                </div>
                <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-link">Vizualizează Cod Sursă</a>
            `;
            
            projectsGrid.appendChild(card);
        });

        displayedCount += nextBatch.length;

        if (btnLoadMore) {
            btnLoadMore.style.display = (displayedCount < filteredProjects.length) ? "inline-block" : "none";
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterButtons.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            currentLangFilter = e.target.getAttribute("data-lang");
            applyFilters();
        });
    });

    if (btnLoadMore) {
        btnLoadMore.addEventListener("click", () => renderNextBatch(false));
    }
    
    initPortfolio();
});