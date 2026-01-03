let currentCategory = '';
let currentAge = '';
let currentLevel = 1;
let currentCorrectAnswer = '';
let usedQuestions = new Set();

const ages = ["2-4", "4-6", "6-8", "8-10", "12-14", "14-16", "18-20", "22-24"];

const dataBase = {
    math: {
        "kids": [["1+1", "2"], ["2+2", "4"], ["3-1", "2"], ["1+2", "3"], ["4-2", "2"]],
        "teens": [["12*12", "144"], ["256/16", "16"], ["(15+5)*4", "80"], ["√144", "12"], ["5^3", "125"]],
        "adults": [["log2(1024)", "10"], ["Производная от 5x", "5"], ["2^10", "1024"], ["√625", "25"], ["15% от 200", "30"]]
    },
    puzzle: {
        "kids": [["Зимой и летом одним цветом?", "елка"], ["Растет на грядке, оранжевая?", "морковь"], ["У кого длинный хобот?", "слон"]],
        "teens": [["Столица Франции?", "париж"], ["Самая высокая гора?", "эверест"], ["Сколько секунд в минуте?", "60"]],
        "adults": [["Валюта Японии?", "иена"], ["Самый твердый минерал?", "алмаз"], ["В каком году распался СССР?", "1991"], ["Автор 'Преступления и наказания'?", "достоевский"]]
    },
    letters: {
        "kids": ["КОТ", "ДОМ", "МАМА", "ПАПА", "СОК"],
        "teens": ["КОМПЬЮТЕР", "ИНТЕРНЕТ", "ПРОГРАММА", "ШКОЛА", "ТЕЛЕФОН"],
        "adults": ["КРИПТОГРАФИЯ", "СИНХРОФАЗОТРОН", "ПРЕПИНАНИЕ", "АББРЕВИАТУРА", "ДЕМОКРАТИЯ"]
    }
};

// Функция выбора возрастной группы для БД
function getGroup(age) {
    let val = parseInt(age.split('-')[0]);
    if (val <= 6) return "kids";
    if (val <= 16) return "teens";
    return "adults";
}

// Инициализация кнопок возраста
const ageGrid = document.getElementById('age-buttons');
if (ageGrid) {
    ages.forEach(age => {
        const btn = document.createElement('button');
        btn.innerText = age;
        btn.onclick = () => selectAge(age);
        ageGrid.appendChild(btn);
    });
}

function updateTheme(age) {
    const body = document.getElementById('body-theme');
    const ageVal = parseInt(age.split('-')[0]);
    body.className = ''; 
    if (ageVal <= 6) body.classList.add('theme-kids');
    else if (ageVal <= 16) body.classList.add('theme-teen');
    else body.classList.add('theme-adult');
}

function selectCategory(cat) {
    currentCategory = cat;
    document.getElementById('category-screen').classList.add('hidden');
    document.getElementById('age-screen').classList.remove('hidden');
}

function selectAge(age) {
    currentAge = age;
    updateTheme(age);
    document.getElementById('age-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    currentLevel = 1;
    usedQuestions.clear();
    generateTask();
}

function generateTask() {
    const visual = document.getElementById('visual-area');
    const task = document.getElementById('task-text');
    const input = document.getElementById('answer-input');
    document.getElementById('level-num').innerText = currentLevel;
    
    input.value = '';
    visual.innerText = '';
    
    let group = getGroup(currentAge);
    let questions = dataBase[currentCategory][group];

    // Выбираем случайный вопрос
    let qIndex = Math.floor(Math.random() * questions.length);
    let questionData = questions[qIndex];

    if (currentCategory === 'letters') {
        // Логика для развивалки (буквы)
        currentCorrectAnswer = questionData.toLowerCase();
        visual.innerText = questionData.split('').sort(() => Math.random() - 0.5).join(' ');
        task.innerText = "Собери слово из букв:";
    } else {
        // Логика для математики и головоломо
        task.innerText = questionData[0];
        currentCorrectAnswer = questionData[1].toLowerCase();
    }
}

function checkAnswer() {
    const userAns = document.getElementById('answer-input').value.toLowerCase().trim();
    const feed = document.getElementById('feedback');

    if (userAns === currentCorrectAnswer) {
        feed.innerText = "⭐ Правильно!";
        feed.style.color = "var(--accent)";
        setTimeout(() => {
            currentLevel++;
            feed.innerText = "";
            if (currentLevel > 50) {
                alert("Победа! Вы прошли 50 уровней!");
                location.reload();
            } else {
                generateTask();
            }
        }, 1000);
    } else {
        feed.innerText = "❌ Попробуй еще раз";
        feed.style.color = "red";
    }
}
