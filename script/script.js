document.addEventListener("DOMContentLoaded", () => {
  const btnOpenModal = document.querySelector("#btnOpenModal");
  const modalBlock = document.querySelector("#modalBlock");
  const closeModal = document.querySelector("#closeModal");
  const questionTitle = document.querySelector("#question");
  const formAnswers = document.querySelector("#formAnswers");
    const prevButton = document.querySelector("#prev");
    const nextButton = document.querySelector("#next");
        const sendButton = document.querySelector("#send");

const questions = [
    {
        question: "Якого кольору бургер?",
        answers: [
            {
                title: 'Стандарт',
                url: './image/burger.png'
            },
            {
                title: 'Чорний',
                url: './image/burgerBlack.png'
            }
        ],
        type: 'radio'
    },
    {
        question: "З якого м'яса котлета?",
        answers: [
            {
                title: 'Курка',
                url: './image/chickenMeat.png'
            },
            {
                title: 'Яловичина',
                url: './image/beefMeat.png'
            },
            {
                title: 'Свинина',
                url: './image/porkMeat.png'
            }
        ],
        type: 'radio'
    },
    {
        question: "Додаткові інгредієнти ?",
        answers: [
            {
                title: 'Помідор',
                url: './image/tomato.png'
            },
            {
                title: 'Огірок',
                url: './image/cucumber.png'
            },
            {
                title: 'Салат',
                url: './image/salad.png'
            },
            {
                title: 'Цибуля',
                url: './image/onion.png'
            }
        ],
        type: 'checkbox'
    },
    {
        question: "Додати соус?",
        answers: [
            {
                title: 'Часниковий',
                url: './image/sauce1.png'
            },
            {
                title: 'Томатний',
                url: './image/sauce2.png'
            },
            {
                title: 'Гірчичний',
                url: './image/sauce3.png'
            }
        ],
        type: 'radio'
    }
];

    const playTest = () => {
        let numberQuestion = 0;

        const finalAnswers = [];

        const renderAnswers = (index) => {
            formAnswers.innerHTML = "";

            questions[index].answers.forEach((answer, i) => {
                const answerItem = document.createElement("div");
                answerItem.classList.add("answers-item", "d-flex", "flex-column");

                answerItem.innerHTML = `
                    <input type="${questions[index].type}" id="answerItem${i}" name="answer" class="d-none" value="${answer.title}">
                    <label for="answerItem${i}" class="d-flex flex-column justify-content-between">
                        <img class="answerImg" src="${answer.url}" alt="${answer.title}">
                        <span>${answer.title}</span>
                    </label>
                `;

                formAnswers.appendChild(answerItem);
            });
        };

        const renderQuestions = (indexQuestion) => {
            switch (true) {
                case indexQuestion >= 0 && indexQuestion < questions.length:
                    questionTitle.textContent = `${questions[indexQuestion].question}`;
                    renderAnswers(indexQuestion);
                    sendButton.classList.add("d-none");
                    nextButton.classList.remove("d-none");
                    if (indexQuestion === 0) {
                        prevButton.classList.add("d-none");
                    } else {
                        prevButton.classList.remove("d-none");
                    }
                    break;

                case indexQuestion === questions.length:
                    questionTitle.textContent = "Введіть номер телефону";
                    prevButton.classList.add("d-none");
                    nextButton.classList.add("d-none");
                    sendButton.classList.remove("d-none");
                    formAnswers.innerHTML = `
                        <div class="input-group mb-3 w-100">
                          <div class="input-group-prepend">
                            <span class="input-group-text" id="NumberPhone">+38</span>
                          </div>
                          <input type="text" class="form-control" placeholder="Номер телефону" aria-label="phone" id="phone">
                        </div>
                    `;
                    break;

                case indexQuestion === questions.length + 1:
                    questionTitle.textContent = "";
                    formAnswers.innerHTML = "Дякуємо за вибір! Наш менеджер Вам зателефонує";
                    prevButton.classList.add("d-none");
                    nextButton.classList.add("d-none");
                    sendButton.classList.add("d-none");
                    setTimeout(() => {
                        modalBlock.classList.remove("d-block");
                    }, 2000);
                    break;
            }
        };

        const checkAnswers = () => {
            const obj = {};

            if (numberQuestion >= 0 && numberQuestion < questions.length) {
                const inputs = [...formAnswers.elements].filter((input) => input.checked);
                inputs.forEach((input, index) => {
                    obj[`${index}_${questions[numberQuestion].question}`] = input.value;
                });
            } else if (numberQuestion === questions.length) {
                const phoneInput = formAnswers.querySelector("input");
                if (phoneInput) {
                    obj["Number Phone"] = phoneInput.value;
                }
            }

            if (Object.keys(obj).length) {
                finalAnswers.push(obj);
            }
        };

        prevButton.onclick = () => {
            if (numberQuestion > 0) {
                numberQuestion -= 1;
                renderQuestions(numberQuestion);
            }
        };

        nextButton.onclick = () => {
            checkAnswers();
            if (numberQuestion < questions.length) {
                numberQuestion += 1;
                renderQuestions(numberQuestion);
            }
        };

        sendButton.onclick = () => {
            checkAnswers();
            numberQuestion += 1;
            renderQuestions(numberQuestion);
            console.log(finalAnswers);
        };

        renderQuestions(numberQuestion);
    };

    btnOpenModal.addEventListener("click", () => {
        modalBlock.classList.add("d-block");
        playTest();
    });

    closeModal.addEventListener("click", () => {
        modalBlock.classList.remove("d-block");
    });
});
