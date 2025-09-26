const islandList = [
    /*{
        icon: 'images/warps/Private_Island.webp',
        name: 'Private Island',
        levelReq: 0,
        size: 'Small',
        fairySouls: 0,
        releaseDate: 2019
    },*/
    {
        icon: 'images/skyblock/warps/SkyBlock.webp',
        name: 'Hub',
        levelReq: 0,
        size: 'Big',
        fairySouls: 80,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Portal_to_the_Gold_Mine.webp',
        name: 'Gold Mines',
        levelReq: 1,
        size: 'Small',
        fairySouls: 12,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Portal_to_the_Deep_Caverns.webp',
        name: 'Deep Caverns',
        levelReq: 5,
        size: 'Small',
        fairySouls: 21,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Carrot_Bait.webp',
        name: 'The Barn',
        levelReq: 1,
        size: 'Small',
        fairySouls: 7,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Carrot_Bait.webp',
        name: 'The Mushroom Desert',
        levelReq: 5,
        size: 'Medium',
        fairySouls: 13,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Portal_to_Birch_Park.webp',
        name: 'The Park',
        levelReq: 1,
        size: 'Small',
        fairySouls: 12,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Portal_to_Spiders_Den.webp',
        name: "Spider's Den",
        levelReq: 1,
        size: 'Medium',
        fairySouls: 19,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Nether.png',
        name: 'Blazing Fortress',
        levelReq: 5,
        size: 'Medium',
        fairySouls: 19,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Dark_Auction.png',
        name: 'Dark Auction',
        levelReq: 0,
        size: 'Small',
        fairySouls: 0,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/The_End_Warp.webp',
        name: 'The End',
        levelReq: 12,
        size: 'Medium',
        fairySouls: 12,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Warp_to_Jerrys_Workshop.webp',
        name: "Jerry's Workshop",
        levelReq: 0,
        size: 'Small',
        fairySouls: 5,
        releaseDate: 2019
    },
    {
        icon: 'images/skyblock/warps/Mort_Skull.webp',
        name: 'Dungeon Hub',
        levelReq: 0,
        size: 'Small',
        fairySouls: 7,
        releaseDate: 2020
    },
    {
        icon: 'images/skyblock/warps/Dwarf_Head.webp',
        name: 'Dwarven Mines',
        levelReq: 12,
        size: 'Big',
        fairySouls: 15,
        releaseDate: 2021
    },
    {
        icon: 'images/skyblock/warps/Ruby_Crystal.webp',
        name: 'Crystal Hollows',
        levelReq: 12,
        size: 'Big',
        fairySouls: 0,
        releaseDate: 2021
    },
    {
        icon: 'images/skyblock/warps/Portal_to_the_Crimson_Isle.webp',
        name: 'Crimson Isle',
        levelReq: 22,
        size: 'Big',
        fairySouls: 29,
        releaseDate: 2022
    },
    {
        icon: 'images/skyblock/warps/Garden_Warp.webp',
        name: 'The Garden',
        levelReq: 5,
        size: 'Medium',
        fairySouls: 1,
        releaseDate: 2023
    },
    {
        icon: 'images/skyblock/warps/Rift_Prism.webp',
        name: 'The Rift',
        levelReq: 12,
        size: 'Big',
        fairySouls: 1,
        releaseDate: 2023
    },
    {
        icon: 'images/skyblock/warps/Backwater_Bayou.webp',
        name: 'Backwater Bayou',
        levelReq: 5,
        size: 'Small',
        fairySouls: 5,
        releaseDate: 2025
    },
    {
        icon: 'images/skyblock/warps/Heart_of_the_forest.png',
        name: 'Galatea',
        levelReq: 0,
        size: 'Medium',
        fairySouls: 12,
        releaseDate: 2025
    }
];

const isaacList = [
    {
        icon: 'images/isaac/Character_Isaac_appearance.webp',
        name: 'Isaac',
        health: 3,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Magdalene_appearance.webp',
        name: 'Magdalene',
        health: 4,
        speed: 1,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Cain_appearance.webp',
        name: 'Cain',
        health: 2,
        speed: 3,
        damage: 3,
        tears: '+0',
        shotSpeed: 1,
        range: 4.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Judas_appearance.png',
        name: 'Judas',
        health: 1,
        speed: 2,
        damage: 4,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_____appearance.webp',
        name: '???',
        health: -1,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Eve_appearance.webp',
        name: 'Eve',
        health: 2,
        speed: 3,
        damage: 1,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Samson_appearance.webp',
        name: 'Samson',
        health: 3,
        speed: 2,
        damage: 2,
        tears: '-0.1',
        shotSpeed: 1.31,
        range: 5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Azazel_appearance.png',
        name: 'Azazel',
        health: -1,
        speed: 3,
        damage: 4,
        tears: '+0.5, x0.267',
        shotSpeed: 1,
        range: 4.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Lazarus_appearance.png',
        name: 'Lazarus',
        health: 3,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 4.5,
        luck: -1,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Eden_appearance.png',
        name: 'Eden',
        health: '?',
        speed: '?',
        damage: '?',
        tears: '±0.75',
        shotSpeed: '1 ± 0.25',
        range: '6.5 ± 1.5',
        luck: '0 ± 1',
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_The_Lost_appearance.webp',
        name: 'The Lost',
        health: 0,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Rebirth'
    },
    {
        icon: 'images/isaac/Character_Lilith_appearance.webp',
        name: 'Lilith',
        health: 1,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Afterbirth'
    },
    {
        icon: 'images/isaac/Character_Keeper_appearance.webp',
        name: 'Keeper',
        health: 2,
        speed: 1,
        damage: 2,
        tears: '-2',
        shotSpeed: 1,
        range: 6.5,
        luck: -2,
        dlc: 'Afterbirth',
    },
    {
        icon: 'images/isaac/Character_Apollyon_appearance.webp',
        name: 'Apollyon',
        health: 2,
        speed: 2,
        damage: 2,
        tears: '+0',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Afterbirth+'
    },
    {
        icon: 'images/isaac/Character_The_Forgotten_appearance.webp',
        name: 'The Forgotten',
        health: -1,
        speed: 2,
        damage: 4,
        tears: '+0, x1/2',
        shotSpeed: 1,
        range: 6.5,
        luck: 0,
        dlc: 'Afterbirth+'
    }
];

let currentList = islandList;
let islandMax = currentList.length;
const guessesList = [];
let randomIsland = null;

window.addEventListener('DOMContentLoaded', function() {
    selectGame();
});

function selectGame() {
    islandMax = currentList.length;
    randomIsland = currentList[Math.floor(Math.random() * currentList.length)];
    
    const keys = Object.keys(currentList[0]);
    for (let i = 0; i < keys.length; i++) {
        if (keys[i] === 'name') continue;
        const category = document.createElement('div');
        category.innerHTML += `${keys[i][0].toUpperCase() + keys[i].slice(1)}<div class="bar"></div>`;
        document.querySelector('.types').appendChild(category);
    }
}

const gameSelect = document.getElementById('selectGame');
const searchInput = document.getElementById('searchIsland');
const searchDropDown = document.getElementById('searchDropDown');
const searchList = document.getElementById('searchList');

let highlight = null;
let filteredIslands = [];

gameSelect.addEventListener('change', (e) => {
    const game = e.target.value;
    if (game === 'skyblock') {
        currentList = islandList;
        document.getElementById('guessTitle').textContent = 'Hypixel Skyblock map!';
    }
    else if (game === 'isaac') {
        currentList = isaacList;
        document.getElementById('guessTitle').textContent = 'Isaac character!';
    }

    document.querySelector('.types').innerHTML = '';
    selectGame();
    document.querySelector('.cards').innerHTML = '';
    document.querySelector('.searchDiv').style.display = 'flex';
    document.querySelector('.summaryDiv')?.remove();
    document.querySelector('.victory')?.remove();
    guessesList.length = 0;
    searchInput.value = '';
    searchDropDown.style.visibility = 'hidden';
    highlight = null;
    filteredIslands = [];
});

function updateHighlight(index) {
    Array.from(searchList.children).forEach(child => child.style.backgroundColor = '#121212');

    if (index !== null) {
        highlight = index;
        const item = searchList.children[highlight];
        if (item) {
            item.style.backgroundColor = '#212b38';
            item.scrollIntoView({ block: 'nearest', behavior: 'auto' });
        }
    } 
    else {
        highlight = null;
    }
}

searchInput.addEventListener('keydown', (e) => {
    const total = searchList.children.length;
    if (total === 0) return;

    if (e.key === 'ArrowUp') {
        if (highlight === null) {
            updateHighlight(total - 1);
        } 
        else {
            updateHighlight(highlight === 0 ? total - 1 : highlight - 1);
        }
        e.preventDefault();
    }
    else if (e.key === 'ArrowDown') {
        if (highlight === null) {
            updateHighlight(0);
        } 
        else {
            updateHighlight(highlight === total - 1 ? 0 : highlight + 1);
        }
        e.preventDefault();
    }
    else if (e.key === 'Enter') {
        if (highlight !== null && filteredIslands[highlight]) {
            showGuess(filteredIslands[highlight]);
        } 
        else {
            showGuess();
        }
        e.preventDefault();
    }
});

searchInput.addEventListener('input', function(e) {
    const value = e.target.value.trim().toLowerCase();

    if (value === '') {
        searchDropDown.style.visibility = 'hidden';
        searchList.innerHTML = '';
        filteredIslands = [];
        highlight = null;
        return;
    }

    searchList.innerHTML = '';
    filteredIslands = currentList.filter(island => island.name.toLowerCase().includes(value));
    
    filteredIslands.forEach((island, index) => {
        const li = document.createElement('li');
        li.textContent = island.name;

        const img = document.createElement('img');
        img.src = island.icon;
        img.alt = island.name;
        li.prepend(img);

        li.addEventListener('click', () => {
            showGuess(island);
        });

        searchList.appendChild(li);
    });

    highlight = null;
    searchDropDown.style.height = `${Math.min(80 * searchList.children.length, 400)}px`;
    searchDropDown.style.visibility = 'visible';
});

document.getElementById('checkBTN').addEventListener('click', () => showGuess());

function showGuess(clickedIsland) {
    if (searchList.children[0] === undefined) return;

    const parentDiv = document.createElement('div');
    parentDiv.classList.add('island-card');

    function createInfoItem(value, randomValue) {
        const item = document.createElement('div');
        item.classList.add('info-item');

        let arrowDirection = '';

        if (typeof value === 'number') {
            if (value > randomValue) {
                arrowDirection = '↓';
            }
            else if (value < randomValue) {
                arrowDirection = '↑';
            }
        }
        else {
            if (value[0] > randomValue[0]) {
                arrowDirection = '↑';
            }
            else if (value[0] < randomValue[0]) {
                arrowDirection = '↓';
            }
        }

        const arrow = document.createElement('span');
        arrow.classList.add('arrow');
        arrow.textContent = arrowDirection; //↓↑
        item.appendChild(arrow);

        const valueEl = document.createElement('span');
        valueEl.classList.add('details');
        valueEl.textContent = value;
        item.appendChild(valueEl);
        return item;
    }

    const properties = Object.keys(currentList[0])
                    .filter(key => key !== 'name')
                    .map(key => ({ key }));
    

    let animDelay = 0;
    const islandName = searchList.children[0].textContent;
    const island = clickedIsland ?? currentList.find(island => island.name.toLowerCase() === islandName.toLowerCase());

    const guessedRow = [];
    
    properties.forEach(prop => {
        const value = island[prop.key];
        const randomValue = randomIsland[prop.key];

        let item;
        if (prop.key === 'icon') {
            item = document.createElement('img');
            item.src = value;
            item.alt = island.name;
            item.classList.add('info-item');
            parentDiv.appendChild(item);

            item.style.animationDelay = `${animDelay}s`;
            animDelay += 0.3;
        } 
        else {
            item = parentDiv.appendChild(createInfoItem(value, randomValue));

            item.classList.add(value === randomValue ? 'correct' : 'incorrect');
            item.style.animationDelay = `${animDelay}s`;
            animDelay += 0.3;

            guessedRow.push(value === randomValue ? '🟩' : '🟥');
        }
    });

    guessesList.unshift(guessedRow);

    const allCorrect = island.name === randomIsland.name && properties
        .filter(prop => prop.key !== 'icon' && prop.key !== 'name')
        .every(prop => island[prop.key] === randomIsland[prop.key]);

    if (allCorrect) {
        setTimeout(() => {
            document.querySelector('.searchDiv').style.display = 'none';

            const victoryDiv = document.createElement('div');
            victoryDiv.classList.add('victory');
            victoryDiv.innerHTML = `
                <p>You guessed correctly!</p>
                <p>${randomIsland.name}</p>
                <img src="${randomIsland.icon}" alt="${randomIsland.name}">
            `;

            document.body.appendChild(victoryDiv);

            const summaryDiv = document.createElement('div');
            summaryDiv.classList.add('summaryDiv');
            summaryDiv.innerHTML = `
                <p>You guessed in ${islandMax - currentList.length} tries!</p>
                ${guessesList
                    .map(subList => `<span class="score">${subList.join(' ')}</span>`)
                    .join('')}
            `;

            const copyButton = document.createElement('button');
            copyButton.textContent = '📋 COPY';
            copyButton.classList.add('copyButton');
            summaryDiv.appendChild(copyButton);

            document.body.appendChild(summaryDiv);

            summaryDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });

            guessesList.length = 0;

            const copyText = summaryDiv.innerText
                            .split("\n")
                            .filter(line => line.trim())
                            .slice(0, -1)
                            .join("\n")
                            .replace(/^You\b/, "I");

            copyButton.addEventListener('click', () => {
                navigator.clipboard.writeText(copyText).then(() => {
                    const copyMessage = document.createElement('p');
                    copyMessage.textContent = 'Copied to clipboard!';
                    summaryDiv.appendChild(copyMessage);
                    setTimeout(() => {
                        copyMessage.remove();
                    }, 4000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            });
        }, Object.keys(currentList[0]).length*300);
    }

    document.querySelector('.cards').prepend(parentDiv);
    currentList.splice(currentList.indexOf(island), 1);
    searchInput.value = '';
    searchDropDown.style.visibility = 'hidden';
}