const STORAGE_KEY = "project-data";

export function save(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function load() {
    const data = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(data);
    
}