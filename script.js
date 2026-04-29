const sections = [
    {
        name: "Extraversión",
        questions: [
            "¿Te gusta socializar con grupos grandes?",
            "¿Te sientes cómodo hablando en público?",
            "¿Prefieres actividades en solitario a las grupales?",
            "¿Eres el centro de atención en fiestas?",
            "¿Te energiza estar con otras personas?"
        ]
    },
    {
        name: "Amabilidad",
        questions: [
            "¿Ayudas a los demás sin esperar nada a cambio?",
            "¿Te preocupas por los sentimientos de los otros?",
            "¿Eres competitivo con los demás?",
            "¿Perdonas fácilmente los errores de los otros?",
            "¿Te gusta cooperar en equipo?"
        ]
    },
    {
        name: "Escrupulosidad",
        questions: [
            "¿Eres organizado y planificado?",
            "¿Cumples con tus responsabilidades?",
            "¿Te cuesta empezar tareas?",
            "¿Eres puntual?",
            "¿Te gusta el orden y la limpieza?"
        ]
    },
    {
        name: "Neuroticismo",
        questions: [
            "¿Te preocupas mucho por el futuro?",
            "¿Te sientes ansioso fácilmente?",
            "¿Eres emocionalmente estable?",
            "¿Reaccionas intensamente a situaciones estresantes?",
            "¿Te cuesta controlar tus emociones?"
        ]
    },
    {
        name: "Apertura",
        questions: [
            "¿Te gusta probar cosas nuevas?",
            "¿Eres creativo e imaginativo?",
            "¿Prefieres rutinas conocidas?",
            "¿Te interesa el arte y la cultura?",
            "¿Disfrutas aprendiendo sobre temas diversos?"
        ]
    }
];

let currentSection = 0;
let answers = {};

document.getElementById('start-btn').addEventListener('click', startTest);
document.getElementById('restart-btn').addEventListener('click', restartTest);

function startTest() {
    document.getElementById('intro').style.display = 'none';
    document.getElementById('sections').style.display = 'block';
    showSection(currentSection);
}

function showSection(index) {
    const sectionsDiv = document.getElementById('sections');
    sectionsDiv.innerHTML = '';

    const section = sections[index];
    const sectionDiv = document.createElement('div');
    sectionDiv.innerHTML = `<h2>${section.name}</h2>`;

    section.questions.forEach((question, qIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `<p>${question}</p>
            <div class="options">
                <label class="option"><input type="radio" name="q${qIndex}" value="1"> 1 (Muy en desacuerdo)</label>
                <label class="option"><input type="radio" name="q${qIndex}" value="2"> 2</label>
                <label class="option"><input type="radio" name="q${qIndex}" value="3"> 3 (Neutral)</label>
                <label class="option"><input type="radio" name="q${qIndex}" value="4"> 4</label>
                <label class="option"><input type="radio" name="q${qIndex}" value="5"> 5 (Muy de acuerdo)</label>
            </div>`;
        sectionDiv.appendChild(questionDiv);
    });

    const nextBtn = document.createElement('button');
    nextBtn.textContent = index < sections.length - 1 ? 'Siguiente' : 'Finalizar';
    nextBtn.addEventListener('click', () => nextSection());
    sectionDiv.appendChild(nextBtn);

    sectionsDiv.appendChild(sectionDiv);
}

function nextSection() {
    // Recopilar respuestas
    const radios = document.querySelectorAll('input[type="radio"]:checked');
    answers[currentSection] = Array.from(radios).map(radio => parseInt(radio.value));

    currentSection++;
    if (currentSection < sections.length) {
        showSection(currentSection);
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('sections').style.display = 'none';
    document.getElementById('results').style.display = 'block';

    const profileDiv = document.getElementById('profile');
    profileDiv.innerHTML = '';

    sections.forEach((section, index) => {
        const scores = answers[index];
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;
        const percentage = (average / 5) * 100;

        const traitDiv = document.createElement('div');
        traitDiv.className = 'trait';
        traitDiv.innerHTML = `
            <h3>${section.name}: ${average.toFixed(1)}/5</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${percentage}%"></div>
            </div>
            <p>${getDescription(section.name, average)}</p>
        `;
        profileDiv.appendChild(traitDiv);
    });
}

function getDescription(trait, score) {
    if (trait === 'Extraversión') {
        if (score < 2.5) return 'Eres introvertido, prefieres actividades solitarias.';
        if (score < 4) return 'Eres moderadamente extravertido.';
        return 'Eres muy extravertido, te gusta socializar.';
    }
    if (trait === 'Amabilidad') {
        if (score < 2.5) return 'Puedes ser competitivo y directo.';
        if (score < 4) return 'Eres amable en general.';
        return 'Eres muy amable y cooperativo.';
    }
    if (trait === 'Escrupulosidad') {
        if (score < 2.5) return 'Te cuesta ser organizado.';
        if (score < 4) return 'Eres organizado en ocasiones.';
        return 'Eres muy organizado y responsable.';
    }
    if (trait === 'Neuroticismo') {
        if (score < 2.5) return 'Eres emocionalmente estable.';
        if (score < 4) return 'Tienes algo de ansiedad.';
        return 'Eres propenso a la ansiedad y emociones intensas.';
    }
    if (trait === 'Apertura') {
        if (score < 2.5) return 'Prefieres rutinas conocidas.';
        if (score < 4) return 'Eres abierto a nuevas ideas.';
        return 'Eres muy creativo y abierto a experiencias.';
    }
    return '';
}

function restartTest() {
    currentSection = 0;
    answers = {};
    document.getElementById('results').style.display = 'none';
    document.getElementById('intro').style.display = 'block';
}
