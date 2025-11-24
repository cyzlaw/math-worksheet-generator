// ========================================
// CURRICULUM DATA - Math Only
// ========================================

const CURRICULUM = {
    math: {
        primary: {
            'Number Sense': ['Addition (1-20)', 'Subtraction (1-20)', 'Counting', 'Place Value'],
            'Measurement': ['Time', 'Length', 'Money'],
            'Geometry': ['2D Shapes', '3D Shapes', 'Patterns'],
            'Data Management': ['Sorting', 'Graphing']
        },
        junior: {
            'Number Sense': ['Multiplication', 'Division', 'Fractions', 'Decimals', 'Place Value'],
            'Measurement': ['Perimeter', 'Area', 'Volume', 'Time'],
            'Geometry': ['Angles', 'Symmetry', 'Transformations'],
            'Data Management': ['Probability', 'Mean/Median/Mode', 'Graphing']
        },
        senior: {
            'Number Sense': ['Integers', 'Ratios', 'Percentages', 'Exponents'],
            'Algebra': ['Linear Equations', 'Polynomials', 'Factoring'],
            'Measurement': ['Surface Area', 'Volume', 'Unit Conversions'],
            'Geometry': ['Pythagorean Theorem', 'Circle Properties', 'Transformations'],
            'Data Management': ['Probability', 'Statistics', 'Data Analysis']
        }
    }
};

// ========================================
// QUESTION GENERATION - Math Only
// ========================================

function generateMathQuestion(topic, gradeLevel) {
    const generators = {
        // PRIMARY MATH
        'Addition (1-20)': () => {
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * (20 - a)) + 1;
            return { question: `${a} + ${b} = ____`, answer: `${a + b}` };
        },
        'Subtraction (1-20)': () => {
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * a) + 1;
            return { question: `${a} - ${b} = ____`, answer: `${a - b}` };
        },
        'Counting': () => {
            const start = Math.floor(Math.random() * 50) + 1;
            const skip = Math.random() > 0.5 ? 2 : 5;
            return {
                question: `Count by ${skip}s: ${start}, ${start + skip}, ____, ${start + skip * 3}`,
                answer: `${start + skip * 2}`
            };
        },
        'Place Value': () => {
            const num = Math.floor(Math.random() * 900) + 100;
            const place = ['hundreds', 'tens', 'ones'][Math.floor(Math.random() * 3)];
            const digit = place === 'hundreds' ? Math.floor(num / 100) :
                place === 'tens' ? Math.floor((num % 100) / 10) : num % 10;
            return { question: `What is the ${place} digit in ${num}?`, answer: `${digit}` };
        },
        'Time': () => {
            const hour = Math.floor(Math.random() * 12) + 1;
            const minutes = [0, 15, 30, 45];
            const minute = minutes[Math.floor(Math.random() * minutes.length)];
            const minuteStr = minute.toString().padStart(2, '0');

            let timeInWords = '';
            const nextHour = hour === 12 ? 1 : hour + 1;

            if (minute === 0) timeInWords = `${hour} o'clock`;
            else if (minute === 15) timeInWords = `quarter past ${hour}`;
            else if (minute === 30) timeInWords = `half past ${hour}`;
            else if (minute === 45) timeInWords = `quarter to ${nextHour}`;

            return { question: `Write the time for: ${timeInWords}`, answer: `${hour}:${minuteStr}` };
        },
        'Length': () => {
            const length = Math.floor(Math.random() * 20) + 1;
            const unit = Math.random() > 0.5 ? 'cm' : 'm';
            return { question: `A pencil is ${length} ${unit} long. How long is it?`, answer: `${length} ${unit}` };
        },
        'Money': () => {
            const dollars = Math.floor(Math.random() * 10);
            const cents = Math.floor(Math.random() * 100);
            return { question: `You have $${dollars}.${cents.toString().padStart(2, '0')}. How much money do you have?`, answer: `$${dollars}.${cents.toString().padStart(2, '0')}` };
        },
        '2D Shapes': () => {
            const shapes = ['triangle', 'square', 'rectangle', 'circle', 'pentagon', 'hexagon'];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const sides = { triangle: 3, square: 4, rectangle: 4, circle: 0, pentagon: 5, hexagon: 6 };
            return { question: `How many sides does a ${shape} have?`, answer: `${sides[shape]}` };
        },
        '3D Shapes': () => {
            const shapes = ['cube', 'sphere', 'cylinder', 'cone'];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            return { question: `Name a 3D shape: ${shape}`, answer: shape };
        },
        'Patterns': () => {
            const patternType = Math.floor(Math.random() * 3);
            if (patternType === 0) {
                // Counting by 2s
                const start = Math.floor(Math.random() * 10) + 1;
                const seq = [start, start + 2, start + 4, start + 6];
                return { question: `Continue the pattern: ${seq.join(', ')}, ____`, answer: `${start + 8}` };
            } else if (patternType === 1) {
                // Counting by 5s
                const start = Math.floor(Math.random() * 10) * 5;
                const seq = [start, start + 5, start + 10, start + 15];
                return { question: `Continue the pattern: ${seq.join(', ')}, ____`, answer: `${start + 20}` };
            } else {
                // Counting by 10s
                const start = Math.floor(Math.random() * 10) * 10;
                const seq = [start, start + 10, start + 20, start + 30];
                return { question: `Continue the pattern: ${seq.join(', ')}, ____`, answer: `${start + 40}` };
            }
        },
        'Sorting': () => {
            // Generate 4 random unique numbers between 1-20
            const numbers = [];
            while (numbers.length < 4) {
                const num = Math.floor(Math.random() * 20) + 1;
                if (!numbers.includes(num)) numbers.push(num);
            }
            const sorted = [...numbers].sort((a, b) => a - b);
            return {
                question: `Sort these numbers from smallest to largest: ${numbers.join(', ')}`,
                answer: sorted.join(', ')
            };
        },
        'Graphing': () => {
            const fruits = ['Apples', 'Bananas', 'Oranges', 'Grapes', 'Strawberries'];
            const selectedFruits = [];
            const counts = [];
            for (let i = 0; i < 3; i++) {
                selectedFruits.push(fruits[i]);
                counts.push(Math.floor(Math.random() * 10) + 1);
            }
            return {
                question: `Create a bar graph showing: ${selectedFruits[0]}: ${counts[0]}, ${selectedFruits[1]}: ${counts[1]}, ${selectedFruits[2]}: ${counts[2]}`,
                answer: `Graph with bars at ${counts.join(', ')}`
            };
        },

        // JUNIOR MATH
        'Multiplication': () => {
            const a = Math.floor(Math.random() * 12) + 1;
            const b = Math.floor(Math.random() * 12) + 1;
            return { question: `${a} × ${b} = ____`, answer: `${a * b}` };
        },
        'Division': () => {
            const b = Math.floor(Math.random() * 12) + 1;
            const result = Math.floor(Math.random() * 12) + 1;
            const a = b * result;
            return { question: `${a} ÷ ${b} = ____`, answer: `${result}` };
        },
        'Fractions': () => {
            const num = Math.floor(Math.random() * 10) + 1;
            const denom = Math.floor(Math.random() * 10) + 2;

            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
            const common = gcd(num, denom);
            const simpleNum = num / common;
            const simpleDenom = denom / common;

            const answer = simpleDenom === 1 ? `${simpleNum}` : `${simpleNum}/${simpleDenom}`;

            return { question: `Simplify: ${num}/${denom}`, answer: answer };
        },
        'Decimals': () => {
            const a = (Math.random() * 10).toFixed(1);
            const b = (Math.random() * 10).toFixed(1);
            return { question: `${a} + ${b} = ____`, answer: `${(parseFloat(a) + parseFloat(b)).toFixed(1)}` };
        },
        'Perimeter': () => {
            const length = Math.floor(Math.random() * 10) + 1;
            const width = Math.floor(Math.random() * 10) + 1;
            return { question: `Find the perimeter of a rectangle with length ${length} cm and width ${width} cm.`, answer: `${2 * (length + width)} cm` };
        },
        'Area': () => {
            const length = Math.floor(Math.random() * 10) + 1;
            const width = Math.floor(Math.random() * 10) + 1;
            return { question: `Find the area of a rectangle with length ${length} cm and width ${width} cm.`, answer: `${length * width} cm²` };
        },
        'Volume': () => {
            const side = Math.floor(Math.random() * 5) + 1;
            return { question: `Find the volume of a cube with side length ${side} cm.`, answer: `${side * side * side} cm³` };
        },
        'Angles': () => {
            const angle = Math.floor(Math.random() * 180) + 1;
            return { question: `What type of angle is ${angle}°?`, answer: angle < 90 ? 'acute' : angle === 90 ? 'right' : 'obtuse' };
        },
        'Symmetry': () => {
            return { question: `Does the letter 'A' have line symmetry?`, answer: 'Yes' };
        },
        'Transformations': () => {
            return { question: `What transformation moves a shape without rotating it?`, answer: 'Translation' };
        },
        'Probability': () => {
            const total = Math.floor(Math.random() * 10) + 5;
            const favorable = Math.floor(Math.random() * total) + 1;
            return { question: `What is the probability of picking a red marble from a bag with ${favorable} red and ${total - favorable} blue marbles?`, answer: `${favorable}/${total}` };
        },
        'Mean/Median/Mode': () => {
            const nums = [2, 4, 4, 6, 8];
            return { question: `Find the mean of: 2, 4, 4, 6, 8`, answer: `${(2 + 4 + 4 + 6 + 8) / 5}` };
        },

        // SENIOR MATH
        'Integers': () => {
            const a = Math.floor(Math.random() * 20) - 10;
            const b = Math.floor(Math.random() * 20) - 10;
            return { question: `${a} + (${b}) = ____`, answer: `${a + b}` };
        },
        'Ratios': () => {
            const a = Math.floor(Math.random() * 10) + 1;
            const b = Math.floor(Math.random() * 10) + 1;
            return { question: `Express the ratio ${a}:${b} in simplest form.`, answer: `${a}:${b}` };
        },
        'Percentages': () => {
            const percent = Math.floor(Math.random() * 100) + 1;
            const total = Math.floor(Math.random() * 100) + 1;
            return { question: `What is ${percent}% of ${total}?`, answer: `${(percent * total / 100).toFixed(2)}` };
        },
        'Exponents': () => {
            const base = Math.floor(Math.random() * 5) + 2;
            const exp = Math.floor(Math.random() * 4) + 1;
            return { question: `${base}^${exp} = ____`, answer: `${Math.pow(base, exp)}` };
        },
        'Linear Equations': () => {
            const a = Math.floor(Math.random() * 10) + 1;
            const b = Math.floor(Math.random() * 20) + 1;
            return { question: `Solve for x: ${a}x = ${b}`, answer: `x = ${(b / a).toFixed(2)}` };
        },
        'Polynomials': () => {
            const a = Math.floor(Math.random() * 5) + 1;
            const b = Math.floor(Math.random() * 5) + 1;
            return { question: `Expand: (x + ${a})(x + ${b})`, answer: `x² + ${a + b}x + ${a * b}` };
        },
        'Factoring': () => {
            const a = Math.floor(Math.random() * 5) + 1;
            const b = Math.floor(Math.random() * 5) + 1;
            return { question: `Factor: x² + ${a + b}x + ${a * b}`, answer: `(x + ${a})(x + ${b})` };
        },
        'Surface Area': () => {
            const side = Math.floor(Math.random() * 5) + 1;
            return { question: `Find the surface area of a cube with side length ${side} cm.`, answer: `${6 * side * side} cm²` };
        },
        'Unit Conversions': () => {
            const meters = Math.floor(Math.random() * 10) + 1;
            return { question: `Convert ${meters} meters to centimeters.`, answer: `${meters * 100} cm` };
        },
        'Pythagorean Theorem': () => {
            const a = 3;
            const b = 4;
            return { question: `Find the hypotenuse of a right triangle with legs ${a} and ${b}.`, answer: `5` };
        },
        'Circle Properties': () => {
            const radius = Math.floor(Math.random() * 10) + 1;
            return { question: `Find the circumference of a circle with radius ${radius} cm. (Use π ≈ 3.14)`, answer: `${(2 * 3.14 * radius).toFixed(2)} cm` };
        },
        'Statistics': () => {
            return { question: `Find the median of: 3, 7, 9, 12, 15`, answer: `9` };
        },
        'Data Analysis': () => {
            return { question: `What is the range of: 5, 12, 3, 18, 7?`, answer: `15` };
        }
    };

    const generator = generators[topic];
    return generator ? generator() : { question: `Sample ${topic} question`, answer: 'Sample answer' };
}

// ========================================
// DOM ELEMENTS
// ========================================

const gradeSelect = document.getElementById('grade-select');
const topicContainer = document.getElementById('topic-list');
const questionCountInput = document.getElementById('question-count');
const questionCountDisplay = document.getElementById('question-count-display');
const includeAnswerKeyCheckbox = document.getElementById('include-answer-key');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const previewContainer = document.getElementById('preview-container');

// ========================================
// EVENT LISTENERS
// ========================================

gradeSelect.addEventListener('change', () => {
    const grade = gradeSelect.value;
    if (!grade) {
        topicContainer.innerHTML = '<p style="color: #666;">Please select a grade first.</p>';
        return;
    }

    const gradeCategory = grade <= 3 ? 'primary' : grade <= 6 ? 'junior' : 'senior';
    const topics = CURRICULUM.math[gradeCategory];

    topicContainer.innerHTML = '';

    // Add Select All / Select None controls
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'topic-controls';
    controlsDiv.innerHTML = `
        <button type="button" class="btn-text" id="btn-select-all">Select All</button>
        <span class="separator">|</span>
        <button type="button" class="btn-text" id="btn-select-none">Select None</button>
    `;
    topicContainer.appendChild(controlsDiv);

    // Event delegation for the new buttons
    controlsDiv.addEventListener('click', (e) => {
        if (e.target.id === 'btn-select-all') {
            topicContainer.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
        } else if (e.target.id === 'btn-select-none') {
            topicContainer.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        }
    });

    Object.entries(topics).forEach(([category, skills]) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.style.marginBottom = '10px';

        const categoryLabel = document.createElement('div');
        categoryLabel.textContent = category;
        categoryLabel.style.fontWeight = 'bold';
        categoryLabel.style.marginBottom = '5px';
        categoryDiv.appendChild(categoryLabel);

        skills.forEach(skill => {
            const label = document.createElement('label');
            label.style.display = 'block';
            label.style.marginLeft = '15px';
            label.style.marginBottom = '3px';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = skill;
            checkbox.style.marginRight = '8px';

            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(skill));
            categoryDiv.appendChild(label);
        });

        topicContainer.appendChild(categoryDiv);
    });
});

questionCountInput.addEventListener('input', () => {
    questionCountDisplay.textContent = questionCountInput.value;
});

generateBtn.addEventListener('click', () => {
    const grade = gradeSelect.value;
    const selectedTopics = Array.from(topicContainer.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    const questionCount = parseInt(questionCountInput.value);
    const includeAnswerKey = includeAnswerKeyCheckbox.checked;

    if (!grade || selectedTopics.length === 0) {
        alert('Please select a grade and at least one topic.');
        return;
    }

    const worksheet = generateWorksheet(grade, selectedTopics, questionCount);
    renderWorksheet(worksheet, grade, includeAnswerKey);
});

downloadBtn.addEventListener('click', () => {
    const grade = gradeSelect.value;
    const selectedTopics = Array.from(topicContainer.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    const questionCount = parseInt(questionCountInput.value);
    const includeAnswerKey = includeAnswerKeyCheckbox.checked;

    if (!grade || selectedTopics.length === 0) {
        alert('Please select a grade and at least one topic.');
        return;
    }

    const worksheet = generateWorksheet(grade, selectedTopics, questionCount);
    downloadPDF(worksheet, grade, includeAnswerKey);
});

// ========================================
// WORKSHEET GENERATION
// ========================================

function generateWorksheet(grade, selectedTopics, questionCount) {
    const gradeCategory = grade <= 3 ? 'primary' : grade <= 6 ? 'junior' : 'senior';
    const questions = [];

    for (let i = 0; i < questionCount; i++) {
        const topic = selectedTopics[Math.floor(Math.random() * selectedTopics.length)];
        const q = generateMathQuestion(topic, gradeCategory);
        questions.push({ ...q, topic });
    }

    return questions;
}

// ========================================
// WORKSHEET RENDERING
// ========================================

function renderWorksheet(questions, grade, includeAnswerKey) {
    const studentName = document.getElementById('student-name').value || '________________';
    const date = document.getElementById('date').value || new Date().toLocaleDateString();

    const gradeCategory = grade <= 3 ? 'primary' : grade <= 6 ? 'junior' : 'senior';

    let html = `
        <div class="worksheet ${gradeCategory}">
            <div class="ws-header">
                <div class="ws-title">Arthur Math Worksheet Generator</div>
                <div class="ws-info">
                    <div class="ws-field"><strong>Name:</strong> ${studentName}</div>
                    <div class="ws-field"><strong>Date:</strong> ${date}</div>
                    <div class="ws-field"><strong>Subject:</strong> Mathematics</div>
                    <div class="ws-field"><strong>Grade:</strong> ${grade}</div>
                </div>
            </div>
            <div class="ws-questions">
    `;

    questions.forEach((q, index) => {
        html += `
            <div class="ws-question-item" style="margin-bottom: 15px;">
                <div class="ws-question-text">${index + 1}. ${q.question}</div>
                <div class="ws-answer-space"></div>
            </div>
        `;
    });

    html += `</div></div>`;

    if (includeAnswerKey) {
        html += `
            <div class="ws-answer-key ${gradeCategory}" style="page-break-before: always; margin-top: 40px; border-top: 2px dashed #ccc; padding-top: 20px;">
                <h2>Answer Key</h2>
                <div class="answers">
        `;

        questions.forEach((q, index) => {
            html += `
                <div class="answer">
                    <span class="answer-number">${index + 1}.</span>
                    <span class="answer-text">${q.answer}</span>
                </div>
            `;
        });

        html += `</div></div>`;
    }

    previewContainer.innerHTML = html;
}

// ========================================
// PDF EXPORT
// ========================================

function downloadPDF(questions, grade, includeAnswerKey) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const studentName = document.getElementById('student-name').value || '________________';
    const date = document.getElementById('date').value || new Date().toLocaleDateString();

    const gradeCategory = grade <= 3 ? 'primary' : grade <= 6 ? 'junior' : 'senior';

    // Header
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Arthur Math Worksheet Generator', 105, 20, { align: 'center' });

    // Student Info
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Name: ${studentName}`, 20, 35);
    doc.text(`Date: ${date}`, 20, 42);
    doc.text(`Subject: Mathematics`, 20, 56);
    doc.text(`Grade: ${grade}`, 20, 63);

    // Questions
    let yPosition = 75;
    const leftColumnX = 20;
    const lineHeight = gradeCategory === 'primary' ? 12 : gradeCategory === 'junior' ? 10 : 8;

    doc.setFontSize(gradeCategory === 'primary' ? 12 : gradeCategory === 'junior' ? 11 : 10);

    questions.forEach((q, index) => {
        if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
        }
        doc.text(`${index + 1}. ${q.question}`, leftColumnX, yPosition);
        yPosition += lineHeight;
    });

    // Answer Key
    if (includeAnswerKey) {
        doc.addPage();
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('Answer Key', 105, 20, { align: 'center' });

        yPosition = 35;
        doc.setFontSize(gradeCategory === 'primary' ? 12 : gradeCategory === 'junior' ? 11 : 10);
        doc.setFont('helvetica', 'normal');

        questions.forEach((q, index) => {
            if (yPosition > 270) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(`${index + 1}. ${q.answer}`, leftColumnX, yPosition);
            yPosition += lineHeight;
        });
    }

    doc.save(`worksheet-grade-${grade}-${date}.pdf`);
}
