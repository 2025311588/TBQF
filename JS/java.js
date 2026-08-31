const answerKey = {
  q1: {
    correct: "B",
    title: "Questão 1: Função na cura de Ruri",
    options: {
      A: "A) Servir como combustível de alta temperatura para a fundição de ferro.",
      B: "B) Atuar como reagente indispensável na síntese do antibiótico sulfanilamida.",
      C: "C) Purificar a água potável reservada aos moradores da Aldeia Ishigami."
    }
  },
  q2: {
    correct: "A",
    title: "Questão 2: Perigo no Lago Mortífero",
    options: {
      A: "A) Devido ao acúmulo do gás invisível e letal sulfeto de hidrogênio (H₂S).",
      B: "B) Pela localização do lago no interior da cratera de um vulcão ativo.",
      C: "C) Pela constante presença de animais predadores atraídos pelo vapor d'água."
    }
  },
  q3: {
    correct: "C",
    title: "Questão 3: Imprecisão científica",
    options: {
      A: "A) O escurecimento da lança de prata ao reagir com os gases de enxofre.",
      B: "B) A filtragem de gases tóxicos por meio do uso de máscaras de carvão ativado.",
      C: "C) A existência de um lago natural de ácido sulfúrico concentrado e puro pronto para coleta."
    }
  }
};

function gradeExam() {
  const form = document.getElementById('quizForm');
  let score = 0;
  const totalQuestions = Object.keys(answerKey).length;
  let feedbackHTML = "";

  for (let qKey in answerKey) {
    const selectedOption = form.elements[qKey].value;
    const qData = answerKey[qKey];

    if (!selectedOption) {
      alert("Por favor, responda a todas as questões antes de enviar.");
      return;
    }

    const isCorrect = selectedOption === qData.correct;
    if (isCorrect) score++;

    feedbackHTML += `
      <div class="result-card">
        <p><strong>${qData.title}</strong> - Status: ${isCorrect ? 'CORRETO' : 'INCORRETO'}</p>
        <p><strong>Sua resposta:</strong> ${qData.options[selectedOption]}</p>
        ${!isCorrect ? `<p><strong>Resposta correta:</strong> ${qData.options[qData.correct]}</p>` : ''}
      </div>
    `;
  }

  const percentage = ((score / totalQuestions) * 100).toFixed(0);
  document.getElementById('scoreDisplay').innerHTML = `<h3>Resultado: ${score}/${totalQuestions} acertos (${percentage}%)</h3>`;
  document.getElementById('feedbackDetails').innerHTML = feedbackHTML;
  document.getElementById('results-section').style.display = 'block';
}

function resetExam() {
  document.getElementById('quizForm').reset();
  document.getElementById('results-section').style.display = 'none';
}